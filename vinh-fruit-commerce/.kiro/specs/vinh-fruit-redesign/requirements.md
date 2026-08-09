# Requirements Document

## Introduction

Tài liệu này định nghĩa yêu cầu cho việc tái thiết kế và tái xây dựng toàn bộ nền tảng Vinh Fruit Commerce trên stack Astro + `@astrojs/cloudflare`, giữ nguyên schema Cloudflare D1 hiện tại, và port toàn bộ route Hono sang Astro API routes. Phạm vi bao gồm: storefront công khai, quản trị (admin), Agent API, tích hợp thanh toán VietQR động có webhook đối soát tự động (song song COD), cùng việc xử lý triệt để các lỗi đã được nhận dạng trong bản hiện tại (XSS, oversell, duplicate customer, auth không fail-closed, thiếu validation/CSRF/rate limit, pricing rule không đúng phạm vi, status transition không kiểm soát, audit log phân tán). Định hướng thiết kế là "Fresh & Local" (chợ quê hiện đại): palette xanh lá cây tươi + cam đất + kem, typography Be Vietnam Pro/Inter, tiếp cận mobile-first, ngôn ngữ giao diện chỉ tiếng Việt. Định danh nội bộ (mã code, tên file, tên API, enum) giữ nguyên tiếng Anh.

## Glossary

- **Platform**: Toàn bộ ứng dụng Vinh Fruit Commerce sau khi tái xây dựng (Astro trên Cloudflare Pages/Workers + D1).
- **Storefront**: Phần giao diện công khai dành cho khách (trang chủ, danh mục, chi tiết sản phẩm, giỏ, đặt hàng, tra cứu).
- **Admin_UI**: Giao diện quản trị chạy dưới `/admin/*` trong Astro app.
- **Admin_API**: Tập hợp API phục vụ Admin_UI dưới `/api/admin/*`.
- **Agent_API**: Tập hợp API phục vụ automation agent dưới `/api/agent/*`.
- **Public_API**: Tập hợp API phục vụ Storefront dưới `/api/*` không thuộc Admin_API hoặc Agent_API.
- **Order_Service**: Module domain xử lý quote giỏ, tạo đơn, cập nhật trạng thái đơn, ghi chuyển động tồn kho, ghi audit log.
- **Product_Service**: Module domain xử lý sản phẩm, giá, danh mục, tồn kho.
- **Pricing_Service**: Module domain tính giá bán lẻ đề xuất dựa trên `price_rules` với phạm vi `all`/`category`/`product`.
- **Customer_Service**: Module domain tìm/dedupe và tạo `customers` theo `phone`, `facebook_id`, `zalo_id`.
- **Auth_Guard**: Middleware xác thực/phân quyền cho Admin_API, Admin_UI và Agent_API.
- **Validator**: Module validation đầu vào dùng Zod cho mọi request POST/PATCH.
- **Rate_Limiter**: Module giới hạn tần suất dùng Cloudflare KV hoặc Durable Object.
- **Audit_Logger**: Helper tập trung ghi bản ghi vào bảng `audit_logs` cho mọi thao tác ghi của admin/agent.
- **Payment_Service**: Module xử lý phương thức thanh toán COD, VietQR động, và đối soát qua webhook.
- **VietQR_Provider**: Nhà cung cấp webhook đối soát giao dịch ngân hàng (PayOS hoặc SePay/Casso) được chọn cấu hình qua biến môi trường.
- **Order_Status**: Enum trạng thái đơn hàng gồm `new`, `consulting`, `pending_confirmation`, `confirmed`, `waiting_deposit`, `preparing`, `ready_to_ship`, `shipping`, `delivered`, `completed`, `cancelled`, `returned`.
- **Payment_Status**: Enum trạng thái thanh toán gồm `unpaid`, `pending`, `partially_paid`, `paid`, `refunded`.
- **Inventory_Movement_Type**: Enum loại chuyển động tồn kho gồm `stock_in`, `order_reserved`, `order_fulfilled`, `order_cancelled_release`, `waste`, `manual_adjustment`, `return_in`.
- **Design_System**: Bộ token thiết kế "Fresh & Local" gồm palette (xanh lá tươi, cam đất, kem), typography (Be Vietnam Pro cho tiêu đề, Inter cho nội dung), spacing, radius, shadow, component primitive.
- **CSRF_Token**: Token chống giả mạo yêu cầu gắn vào mỗi form mutation của Admin_UI.
- **Allowlist**: Danh sách origin được phép gọi Admin_API và Agent_API (qua header `Origin`/CORS).

## Requirements

### Requirement 1 — Kiến trúc nền tảng Astro trên Cloudflare

**User Story:** Là đội kỹ thuật, tôi muốn toàn bộ hệ thống chạy trên Astro + `@astrojs/cloudflare` với Cloudflare D1, để kế thừa dữ liệu hiện có và tận dụng SSR/edge mà không phải migrate schema.

#### Acceptance Criteria

1. THE Platform SHALL được xây dựng bằng Astro cấu hình adapter `@astrojs/cloudflare` với output `server`.
2. THE Platform SHALL sử dụng Cloudflare D1 binding `DB` và giữ nguyên schema hiện có tại `migrations/0001_initial_schema.sql` và `migrations/0002_ops_modules.sql` không xoá bảng, không đổi tên cột đã có.
3. THE Platform SHALL cung cấp Astro API routes thay thế toàn bộ endpoint Hono hiện tại tại các namespace `/api/*`, `/api/admin/*`, `/api/agent/*` theo hợp đồng mô tả trong `ARCHITECTURE.md`.
4. THE Platform SHALL expose endpoint `GET /api/health` trả về HTTP 200 với body JSON chứa trường `status` giá trị `"ok"` khi D1 binding truy cập thành công.
5. WHEN Platform khởi động trong môi trường `production` và biến `DB` không được binding, THE Platform SHALL trả về HTTP 503 cho mọi request không phải `/api/health` và ghi lỗi vào log server.
6. THE Platform SHALL triển khai được qua `wrangler deploy` với `wrangler.jsonc` cập nhật cho Astro Cloudflare adapter mà không cần thay đổi cấu trúc D1 database.

### Requirement 2 — Hệ thống thiết kế "Fresh & Local"

**User Story:** Là khách hàng truy cập bằng điện thoại, tôi muốn giao diện gợi cảm giác chợ quê hiện đại, ấm áp và dễ đọc, để tin tưởng và đặt hàng nhanh.

#### Acceptance Criteria

1. THE Storefront SHALL sử dụng palette màu gồm tông xanh lá tươi (primary), cam đất (accent) và kem (background) được khai báo dưới dạng CSS custom properties trong một stylesheet duy nhất.
2. THE Storefront SHALL sử dụng font tiêu đề `Be Vietnam Pro` và font nội dung `Inter`, được nạp qua self-host hoặc Google Fonts với preconnect.
3. THE Storefront SHALL render layout mobile-first với breakpoint tối thiểu tại `640px`, `768px`, `1024px` và không yêu cầu cuộn ngang trên viewport rộng `360px`.
4. THE Storefront SHALL hiển thị mọi văn bản hướng tới khách hàng bằng tiếng Việt có dấu.
5. WHERE một component có trạng thái tương tác (hover, focus, active, disabled), THE Storefront SHALL cung cấp dấu hiệu thị giác khác biệt đạt tỉ lệ tương phản tối thiểu 4.5:1 với nền tương ứng.
6. THE Design_System SHALL được đóng gói dưới dạng token (màu, spacing, radius, shadow, font-size) tái dùng được cho cả Storefront và Admin_UI.
7. THE Admin_UI SHALL sử dụng cùng Design_System với Storefront nhưng cho phép mật độ (density) cao hơn cho bảng biểu quản trị.

### Requirement 3 — Storefront công khai

**User Story:** Là khách hàng, tôi muốn xem sản phẩm, bỏ vào giỏ, đặt hàng và tra cứu đơn bằng tiếng Việt trên điện thoại, để mua trái cây nhanh không cần đăng nhập.

#### Acceptance Criteria

1. THE Storefront SHALL render các trang `/`, `/san-pham`, `/san-pham/[slug]`, `/gio-hang`, `/dat-hang`, `/tra-cuu-don` bằng SSR tại edge.
2. WHEN khách truy cập `/san-pham`, THE Public_API SHALL trả về danh sách sản phẩm có `status = 'active'` kèm phân trang với kích thước trang mặc định 20 và tối đa 60.
3. WHEN khách mở `/san-pham/[slug]` với `slug` hợp lệ, THE Storefront SHALL hiển thị tên, ảnh, đơn vị, xuất xứ, mô tả, giá bán, giá khuyến mãi (nếu có) và trạng thái tồn kho.
4. IF `slug` không tồn tại hoặc sản phẩm có `status != 'active'`, THEN THE Storefront SHALL trả HTTP 404 với trang lỗi thân thiện bằng tiếng Việt.
5. WHEN khách gửi form đặt hàng nhanh tại `/dat-hang`, THE Public_API SHALL tiếp nhận payload gồm `items`, `receiverName`, `receiverPhone`, `shippingAddress`, `paymentMethod`, `deliveryNote` và trả về `order_code` cùng hướng dẫn thanh toán tương ứng.
6. WHEN khách gọi `GET /api/orders/track?code=&phone=` với `code` và `phone` khớp một đơn, THE Public_API SHALL trả về trạng thái đơn, danh sách item và tiến trình giao hàng.
7. IF `code` hoặc `phone` không khớp, THEN THE Public_API SHALL trả HTTP 404 với thông báo tiếng Việt không tiết lộ đơn nào khác.

### Requirement 4 — Giỏ hàng, báo giá và tạo đơn với chống oversell

**User Story:** Là chủ shop, tôi muốn mỗi đơn đặt phải trừ tồn kho ngay tại thời điểm tạo và ghi chuyển động tồn kho, để không bao giờ bán vượt tồn kho thực.

#### Acceptance Criteria

1. WHEN Order_Service nhận yêu cầu quote giỏ với danh sách `items`, THE Order_Service SHALL từ chối quote nếu bất kỳ sản phẩm nào có `status != 'active'` hoặc `stock_qty < quantity` và trả về mã lỗi `stock_not_enough:{productId}`.
2. WHEN Order_Service tạo đơn thành công, THE Order_Service SHALL giảm `products.stock_qty` của mỗi dòng đúng bằng `quantity` đặt trong cùng một transaction ghi đơn.
3. WHEN Order_Service tạo đơn thành công, THE Order_Service SHALL ghi một bản ghi `inventory_movements` với `type = 'order_reserved'`, `quantity` âm tương ứng, `ref_type = 'order'`, `ref_id = order.id` cho mỗi order item.
4. IF hai yêu cầu tạo đơn đồng thời cùng tham chiếu sản phẩm có `stock_qty` chỉ đủ cho một đơn, THEN THE Order_Service SHALL chỉ cho phép một đơn thành công và trả `stock_not_enough` cho đơn còn lại, dựa trên kiểm tra tồn kho atomic với điều kiện `stock_qty >= quantity` trong câu UPDATE.
5. WHEN Order_Service chuyển đơn sang trạng thái `cancelled` từ các trạng thái trước `delivered`, THE Order_Service SHALL ghi `inventory_movements` với `type = 'order_cancelled_release'` và cộng lại `products.stock_qty` đúng bằng số lượng đã trừ trước đó.
6. WHEN Order_Service chuyển đơn sang trạng thái `delivered`, THE Order_Service SHALL ghi `inventory_movements` với `type = 'order_fulfilled'` nhưng không thay đổi `stock_qty` thêm lần nữa.
7. THE Order_Service SHALL tính phí vận chuyển mặc định 20.000đ với đơn `subtotal < 300.000đ` và 0đ khi `subtotal >= 300.000đ`, tương thích hành vi hiện tại.

### Requirement 5 — Thanh toán VietQR động + webhook đối soát tự động và COD song song

**User Story:** Là chủ shop, tôi muốn khách có thể chọn COD hoặc chuyển khoản VietQR động, hệ thống tự đối soát khi ngân hàng gọi webhook, và tôi vẫn có cách đối soát thủ công khi webhook lỗi.

#### Acceptance Criteria

1. WHEN khách chọn `paymentMethod = 'cod'`, THE Payment_Service SHALL tạo đơn với `payment_status = 'unpaid'` và không phát sinh VietQR.
2. WHEN khách chọn `paymentMethod = 'bank_deposit'` hoặc `bank_full`, THE Payment_Service SHALL sinh memo giao dịch duy nhất theo format `VF {order_code}` (không dấu, không khoảng trắng thừa) và sinh payload VietQR động gồm `accountNumber`, `accountName`, `bankBin`, `amount`, `addInfo` dựa trên biến môi trường `BANK_ACCOUNT_NUMBER`, `BANK_ACCOUNT_NAME`, `BANK_BIN`.
3. THE Payment_Service SHALL lưu `payments` với `method = paymentMethod`, `amount = deposit_amount` (với `bank_deposit`) hoặc `grand_total` (với `bank_full`), `status = 'pending'`, `transaction_ref = memo`.
4. THE Platform SHALL expose endpoint `POST /api/webhooks/vietqr` nhận sự kiện đối soát từ VietQR_Provider đã được cấu hình.
5. WHEN `POST /api/webhooks/vietqr` được gọi, THE Payment_Service SHALL xác thực chữ ký webhook bằng khoá `WEBHOOK_SECRET` theo scheme của VietQR_Provider và từ chối HTTP 401 nếu chữ ký không hợp lệ.
6. WHEN webhook hợp lệ và memo chứa một `order_code` tồn tại với `payments.status = 'pending'`, THE Payment_Service SHALL cập nhật `payments.status = 'paid'`, `payments.paid_at = now`, và đặt `orders.payment_status` thành `paid` nếu số tiền khớp `grand_total`, hoặc `partially_paid` nếu nhỏ hơn `grand_total` nhưng `>= deposit_amount`.
7. IF webhook hợp lệ nhưng memo không khớp bất kỳ `order_code` nào, THEN THE Payment_Service SHALL ghi payment mồ côi (orphan) với `order_id = NULL` và trạng thái `pending` kèm audit log `payment.orphan_received` để nhân viên đối soát thủ công.
8. THE Admin_UI SHALL cung cấp trang đối soát thủ công cho phép admin gán một payment mồ côi vào đơn cụ thể và chuyển trạng thái thanh toán tương ứng.
9. THE Payment_Service SHALL coi COD và VietQR động là hai phương thức song song: một đơn có thể có thêm phần COD phần chuyển khoản khi `paymentMethod = 'bank_deposit'`.
10. THE Platform SHALL cho phép cấu hình `VIETQR_PROVIDER` với giá trị `payos` hoặc `sepay` và dùng đúng adapter tương ứng mà không thay đổi giao diện Payment_Service.

### Requirement 6 — Admin UI an toàn XSS với CSRF

**User Story:** Là admin, tôi muốn dashboard và trang quản trị hiển thị dữ liệu khách nhập một cách an toàn, và mọi thao tác ghi đều được bảo vệ chống CSRF.

#### Acceptance Criteria

1. THE Admin_UI SHALL render mọi dữ liệu có nguồn gốc do khách/agent nhập (tên khách, địa chỉ, ghi chú, tên sản phẩm tự nhập, tiêu đề câu hỏi) thông qua cơ chế binding component của Astro (ví dụ `{value}`) thay vì nối chuỗi HTML.
2. THE Admin_UI SHALL không sử dụng `set:html`, `innerHTML`, hoặc `dangerouslySetInnerHTML` với bất kỳ dữ liệu từ cơ sở dữ liệu hay request.
3. WHEN Admin_UI cần render định dạng giàu (ví dụ mô tả sản phẩm có Markdown), THE Admin_UI SHALL đi qua một trình sanitize allowlist thẻ (ví dụ DOMPurify hoặc sanitize-html với danh sách tối thiểu) trước khi gắn vào DOM.
4. THE Admin_UI SHALL gắn một CSRF_Token vào mọi form POST/PATCH/DELETE qua trường ẩn `csrf_token` và header `x-csrf-token`.
5. WHEN Admin_API nhận request mutation, THE Auth_Guard SHALL so khớp `csrf_token` trong body/header với token đã phát cho phiên hiện tại và trả HTTP 403 nếu không khớp.
6. THE Admin_UI SHALL đặt Content-Security-Policy response header với `default-src 'self'` và không cho phép `unsafe-inline` script.
7. WHEN dashboard admin đếm `pendingOrders`, THE Admin_API SHALL đếm các đơn có `status IN ('new', 'consulting', 'pending_confirmation')` để phản ánh đúng đơn cần xử lý.

### Requirement 7 — Agent API với quota, token và payload chuẩn

**User Story:** Là automation agent, tôi muốn gọi Agent_API bằng bearer token, theo hợp đồng rõ ràng, để tạo đơn, cập nhật trạng thái, và đồng bộ hội thoại.

#### Acceptance Criteria

1. THE Agent_API SHALL yêu cầu header `Authorization: Bearer <AGENT_API_TOKEN>` cho mọi endpoint dưới `/api/agent/*`.
2. IF header Authorization vắng hoặc token không khớp `AGENT_API_TOKEN`, THEN THE Auth_Guard SHALL trả HTTP 401 và không tiết lộ thông tin token trong body.
3. WHEN `NODE_ENV = 'production'` và biến môi trường `AGENT_API_TOKEN` rỗng hoặc không được cấu hình, THE Auth_Guard SHALL từ chối toàn bộ request Agent_API với HTTP 503 và thông báo `agent_api_disabled`.
4. THE Agent_API SHALL expose tối thiểu các endpoint: `GET /api/agent/products/today-prices`, `GET /api/agent/promotions/active`, `POST /api/agent/orders`, `PATCH /api/agent/orders/:id/status`, `POST /api/agent/conversations`, `POST /api/agent/messages`.
5. WHEN Agent_API tạo đơn, THE Order_Service SHALL thực thi cùng đường ghi tồn kho và audit như đơn do khách tạo.
6. THE Agent_API SHALL áp dụng rate limit tối thiểu 60 request/phút trên mỗi token theo Rate_Limiter.
7. IF rate limit bị vượt, THEN THE Rate_Limiter SHALL trả HTTP 429 với header `Retry-After` chứa số giây chờ.

### Requirement 8 — Xác thực fail-closed, Admin auth và CORS allowlist

**User Story:** Là chủ shop, tôi muốn khi secret admin/agent không được cấu hình trong production thì hệ thống từ chối mọi truy cập quản trị, để tránh lộ cửa sau.

#### Acceptance Criteria

1. WHEN `NODE_ENV = 'production'` và biến `ADMIN_TOKEN` rỗng hoặc không được cấu hình, THE Auth_Guard SHALL từ chối toàn bộ Admin_API và Admin_UI với HTTP 503 kèm thông báo `admin_disabled`.
2. WHEN `NODE_ENV = 'production'` và biến `AGENT_API_TOKEN` rỗng, THE Auth_Guard SHALL áp dụng hành vi tương tự cho Agent_API theo Requirement 7.
3. THE Admin_UI SHALL yêu cầu người dùng xác thực bằng `ADMIN_TOKEN` hoặc session hợp lệ trước khi render bất kỳ trang nào ngoài màn hình đăng nhập.
4. THE Platform SHALL áp dụng chính sách CORS như sau: Public_API cho phép mọi origin với method GET/POST/PATCH và chỉ header tối thiểu; Admin_API và Agent_API chỉ cho phép origin có trong Allowlist cấu hình qua `ADMIN_ALLOWED_ORIGINS` và `AGENT_ALLOWED_ORIGINS`.
5. IF request Admin_API hoặc Agent_API đến từ origin không thuộc Allowlist, THEN THE Auth_Guard SHALL không trả header `Access-Control-Allow-Origin` và từ chối HTTP 403 khi là preflight.
6. THE Platform SHALL đặt cookie phiên admin với thuộc tính `HttpOnly`, `Secure`, `SameSite=Lax`.

### Requirement 9 — Validation đầu vào và Rate limiting

**User Story:** Là đội kỹ thuật, tôi muốn mọi endpoint ghi đều được validate bằng schema và các form công khai có rate limit, để chống dữ liệu rác và lạm dụng.

#### Acceptance Criteria

1. THE Validator SHALL định nghĩa schema Zod cho payload của mọi endpoint POST/PATCH của Public_API, Admin_API và Agent_API.
2. WHEN một request POST/PATCH đến với body không đúng schema, THE Validator SHALL trả HTTP 400 với body gồm trường `error = 'invalid_input'` và `details` liệt kê field lỗi.
3. THE Rate_Limiter SHALL giới hạn `POST /api/contact-requests` và `POST /api/chat/messages` ở tối đa 10 request/phút trên mỗi IP.
4. THE Rate_Limiter SHALL giới hạn `POST /api/agent/*` ở tối đa 60 request/phút trên mỗi token theo Requirement 7.
5. IF giới hạn bị vượt, THEN THE Rate_Limiter SHALL trả HTTP 429 với header `Retry-After`.
6. THE Validator SHALL từ chối chuỗi chứa ký tự điều khiển ASCII (< 0x20 ngoại trừ `\n`, `\t`) trong trường `receiverName`, `shippingAddress`, `deliveryNote`.

### Requirement 10 — Khách hàng với dedupe theo phone/facebook_id/zalo_id

**User Story:** Là chủ shop, tôi muốn khi một khách đặt nhiều đơn qua web, Facebook hoặc Zalo thì vẫn chỉ có một hồ sơ khách duy nhất, để báo cáo và CRM chính xác.

#### Acceptance Criteria

1. WHEN Customer_Service xử lý đơn mới có `customer.phone`, THE Customer_Service SHALL tìm một `customers` hiện hữu theo `phone` đã chuẩn hoá (loại bỏ khoảng trắng và ký tự phi số ngoại trừ `+`) trước khi tạo mới.
2. WHEN Customer_Service xử lý đơn có `customer.facebookId` hoặc `customer.zaloId`, THE Customer_Service SHALL tìm theo các trường này như kênh phụ để gộp về hồ sơ phone đã có.
3. IF tồn tại `customers` khớp theo `phone`, THEN THE Customer_Service SHALL cập nhật các trường còn trống (`email`, `facebook_id`, `zalo_id`, `full_name` nếu bản ghi cũ rỗng) thay vì tạo bản ghi mới.
4. IF không có bản ghi phù hợp, THEN THE Customer_Service SHALL tạo `customers` mới với `phone` chuẩn hoá.
5. THE Customer_Service SHALL áp dụng cùng quy tắc dedupe cho đơn từ Public_API và Agent_API.
6. THE Platform SHALL thêm một unique index tương đương trên `customers.phone` (xử lý bằng migration mới hoặc logic ứng dụng nếu migration làm mất dữ liệu) để đảm bảo không tồn tại hai bản ghi cùng `phone` chuẩn hoá.

### Requirement 11 — Order Status enum và chuyển trạng thái có kiểm soát

**User Story:** Là admin, tôi muốn không thể nhảy trạng thái đơn một cách tuỳ tiện, để tiến trình xử lý minh bạch và audit được.

#### Acceptance Criteria

1. THE Order_Service SHALL coi `Order_Status` là một enum đóng với đúng 12 giá trị liệt kê trong Glossary.
2. WHEN `PATCH /api/admin/orders/:id/status` hoặc `PATCH /api/agent/orders/:id/status` được gọi với `status` không thuộc `Order_Status`, THE Order_Service SHALL trả HTTP 400 với lỗi `invalid_status`.
3. THE Order_Service SHALL chỉ cho phép các chuyển trạng thái sau: `new → consulting`, `new → pending_confirmation`, `new → cancelled`, `consulting → pending_confirmation`, `consulting → cancelled`, `pending_confirmation → confirmed`, `pending_confirmation → cancelled`, `confirmed → waiting_deposit`, `confirmed → preparing`, `confirmed → cancelled`, `waiting_deposit → preparing`, `waiting_deposit → cancelled`, `preparing → ready_to_ship`, `preparing → cancelled`, `ready_to_ship → shipping`, `shipping → delivered`, `shipping → returned`, `delivered → completed`, `delivered → returned`.
4. IF một chuyển trạng thái không thuộc danh sách cho phép, THEN THE Order_Service SHALL trả HTTP 409 với lỗi `illegal_status_transition` và không thay đổi dữ liệu.
5. WHEN một chuyển trạng thái hợp lệ được thực hiện, THE Order_Service SHALL cập nhật `updated_at` và ghi audit log `order.status_updated` với `before_json = { status: prev }` và `after_json = { status: next }`.

### Requirement 12 — Pricing rule đúng phạm vi all/category/product

**User Story:** Là chủ shop, tôi muốn `price_rules` áp đúng theo scope của rule (all, category, hay từng product), để gợi ý giá bán lẻ chính xác.

#### Acceptance Criteria

1. THE Pricing_Service SHALL chọn rule áp dụng cho một sản phẩm theo thứ tự ưu tiên: `scope = 'product'` khớp `product_id` → `scope = 'category'` khớp `category_id` → `scope = 'all'`.
2. IF không có rule nào khớp, THEN THE Pricing_Service SHALL dùng giá trị mặc định `margin_percent = 30`, `handling_fee = 0`, `waste_percent = 0`, `rounding_step = 1000`.
3. THE Pricing_Service SHALL tính giá đề xuất theo công thức: `base = cost_price * (1 + waste_percent/100)`, `price = base * (1 + margin_percent/100) + handling_fee`, `retail_price = ceil(price / rounding_step) * rounding_step`.
4. WHEN `POST /api/admin/pricing/suggest` được gọi, THE Admin_API SHALL trả về danh sách sản phẩm kèm `suggested_retail_price`, `applied_rule_id`, `applied_rule_scope`.
5. WHEN `POST /api/admin/pricing/apply` được gọi với danh sách `product_id` và giá đã duyệt, THE Admin_API SHALL cập nhật `products.retail_price` và ghi audit log `pricing.applied` với `before_json` là giá trước và `after_json` là giá sau cho từng sản phẩm.

### Requirement 13 — Audit log tập trung qua helper

**User Story:** Là đội kỹ thuật, tôi muốn mọi thao tác ghi quan trọng đều được log qua một helper duy nhất, để không sót action và dễ đổi schema log về sau.

#### Acceptance Criteria

1. THE Audit_Logger SHALL là module duy nhất thực hiện `INSERT INTO audit_logs` trong toàn bộ codebase.
2. THE Audit_Logger SHALL cung cấp hàm `log(db, { actorType, actorId, action, entityType, entityId, before, after })` tự sinh `id` và `created_at`.
3. WHEN một thao tác ghi xảy ra ở Order_Service, Pricing_Service, Payment_Service, Customer_Service, Product_Service, THE module tương ứng SHALL gọi Audit_Logger với `actorType` là `'user'`, `'admin'`, hoặc `'agent'` tuỳ nguồn request.
4. THE Audit_Logger SHALL serialize `before`/`after` bằng `JSON.stringify` và không log giá trị của trường nhạy cảm (ví dụ `password_hash`, token, CSRF token).
5. WHEN `payment.orphan_received` hoặc `payment.reconciled` xảy ra, THE Payment_Service SHALL gọi Audit_Logger để ghi thao tác với đầy đủ `entity_id` của payment.

### Requirement 14 — Kiểm thử tự động cho luồng quan trọng

**User Story:** Là đội kỹ thuật, tôi muốn các module domain quan trọng được bọc bằng unit/integration test, để mỗi lần refactor không gây hồi quy nghiệp vụ.

#### Acceptance Criteria

1. THE Platform SHALL có unit test cho `Order_Service.quoteCart` phủ các trường hợp: giỏ rỗng, sản phẩm không active, thiếu tồn kho, đủ tồn kho và tính đúng `subtotal`, `shippingFee`, `grandTotal`.
2. THE Platform SHALL có integration test cho `Order_Service.createOrder` chạy trên D1 local (Miniflare) kiểm chứng: đơn được ghi, `stock_qty` giảm, `inventory_movements` type `order_reserved` được ghi, audit log `order.created` được tạo, và `customers` được dedupe theo `phone`.
3. THE Platform SHALL có unit test cho `Pricing_Service` kiểm chứng thứ tự ưu tiên rule `product > category > all` và công thức `retail_price` với ít nhất 3 cặp input/expected.
4. THE Platform SHALL có unit test cho Payment_Service kiểm chứng VietQR memo được sinh đúng format `VF {order_code}` và payload VietQR động chứa các trường bắt buộc.
5. THE Platform SHALL có unit test cho xác thực chữ ký webhook VietQR_Provider với ít nhất một case hợp lệ và một case sai chữ ký.
6. THE Platform SHALL có integration test cho `updateOrderStatus` kiểm chứng chuyển trạng thái hợp lệ thành công và chuyển trạng thái không hợp lệ bị từ chối với lỗi `illegal_status_transition`.
7. THE Platform SHALL cấu hình lệnh `npm test` chạy toàn bộ unit và integration test trong chế độ một lần (không watch) và trả exit code khác 0 khi có test thất bại.
