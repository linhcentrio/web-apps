// Site configuration
export const siteConfig = {
    name: "NgheDuc",
    fullName: "NgheDuc Platform",
    description: "Nền tảng du học nghề Đức thông minh - Tư vấn 24/7 bởi AI",
    tagline: "Mở cánh cửa tương lai tại Đức",
    url: "https://ngheduc.vn",

    // Contact info
    contact: {
        phone: "1900-xxxx",
        email: "contact@ngheduc.vn",
        address: "Hà Nội, Việt Nam",
        workingHours: "8:00 - 21:00 (Thứ 2 - CN)"
    },

    // Social links
    social: {
        facebook: "https://facebook.com/ngheduc",
        tiktok: "https://tiktok.com/@ngheduc",
        youtube: "https://youtube.com/@ngheduc",
        zalo: "https://zalo.me/ngheduc"
    },

    // Stats
    stats: {
        students: "500+",
        successRate: "95%",
        partners: "50+",
        yearsExperience: "5+"
    }
};

// Navigation items
export const navItems = [
    { href: "/", label: "Trang chủ" },
    { href: "/nganh-nghe", label: "Ngành nghề" },
    { href: "/lo-trinh", label: "Lộ trình" },
    { href: "/chi-phi", label: "Chi phí" },
    { href: "/blog", label: "Blog" },
    { href: "/lien-he", label: "Liên hệ" }
];

// Admin navigation
export const adminNavItems = [
    { href: "/admin", label: "Dashboard", icon: "📊" },
    { href: "/admin/leads", label: "Leads", icon: "👥" },
    { href: "/admin/email", label: "Email", icon: "📧" },
    { href: "/admin/documents", label: "Tài liệu", icon: "📄" },
    { href: "/admin/analytics", label: "Analytics", icon: "📈" },
    { href: "/admin/templates", label: "Templates", icon: "📝" },
    { href: "/admin/payments", label: "Thanh toán", icon: "💳" }
];

// Journey steps
export const journeySteps = [
    {
        step: 1,
        title: "Tư vấn & Đăng ký",
        description: "Đánh giá hồ sơ, chọn ngành phù hợp với năng lực và sở thích",
        duration: "1-2 tuần",
        icon: "📋"
    },
    {
        step: 2,
        title: "Học tiếng Đức",
        description: "Lộ trình A1 → A2 → B1 với giáo viên chuyên môn, cam kết đầu ra",
        duration: "8-10 tháng",
        icon: "📚"
    },
    {
        step: 3,
        title: "Xử lý hồ sơ & Visa",
        description: "Hỗ trợ hoàn thiện hồ sơ, phỏng vấn visa với tỷ lệ đậu 95%+",
        duration: "2-3 tháng",
        icon: "📄"
    },
    {
        step: 4,
        title: "Xuất cảnh",
        description: "Chuẩn bị hành lý, bay sang Đức, được đón tiếp và hỗ trợ ổn định",
        duration: "1 tuần",
        icon: "✈️"
    },
    {
        step: 5,
        title: "Học nghề & Làm việc",
        description: "Học + làm 3 năm, nhận lương 25-45 triệu/tháng, cơ hội định cư",
        duration: "3 năm",
        icon: "🎓"
    }
];

// Testimonials
export const testimonials = [
    {
        id: 1,
        name: "Nguyễn Văn A",
        role: "Điều dưỡng tại Berlin",
        avatar: "/avatars/1.jpg",
        content: "Nhờ NgheDuc, em đã đậu B1 ngay lần đầu và có visa chỉ trong 3 tháng. Giờ em đang làm điều dưỡng với mức lương 35 triệu/tháng.",
        rating: 5,
        year: 2024
    },
    {
        id: 2,
        name: "Trần Thị B",
        role: "Nhân viên khách sạn tại Munich",
        avatar: "/avatars/2.jpg",
        content: "Quy trình rõ ràng, đội ngũ hỗ trợ tận tình. AI chatbot giúp em giải đáp thắc mắc bất cứ lúc nào.",
        rating: 5,
        year: 2024
    },
    {
        id: 3,
        name: "Lê Văn C",
        role: "Kỹ thuật viên điện tại Frankfurt",
        avatar: "/avatars/3.jpg",
        content: "Từ một học sinh tỉnh lẻ, giờ em đã có công việc ổn định và tương lai rộng mở tại Đức.",
        rating: 5,
        year: 2023
    }
];

// FAQ items
export const faqItems = [
    {
        question: "Chi phí du học nghề Đức là bao nhiêu?",
        answer: "Tổng chi phí ban đầu khoảng 150-200 triệu VNĐ bao gồm học phí tiếng, hồ sơ visa, vé máy bay. Học nghề tại Đức MIỄN PHÍ 100% và bạn được trả lương 25-45 triệu/tháng ngay khi đi làm."
    },
    {
        question: "Điều kiện để tham gia du học nghề Đức?",
        answer: "Tốt nghiệp THPT (hoặc tương đương), độ tuổi 18-27, sức khỏe tốt, có đủ chi phí ban đầu. Không yêu cầu biết tiếng Đức trước."
    },
    {
        question: "Mất bao lâu để xuất cảnh?",
        answer: "Trung bình 10-12 tháng từ khi đăng ký: 8-10 tháng học tiếng + 2-3 tháng xử lý visa và chuẩn bị xuất cảnh."
    },
    {
        question: "Có được ở lại Đức sau khi học xong không?",
        answer: "Có! Sau 3 năm học nghề, bạn có quyền ở lại làm việc với visa lao động. Sau 5 năm có thể xin định cư vĩnh viễn (PR) tại Đức."
    },
    {
        question: "NgheDuc hỗ trợ những gì?",
        answer: "Chúng tôi hỗ trợ toàn bộ quy trình: tư vấn định hướng, dạy tiếng Đức với cam kết đầu ra B1, làm hồ sơ visa, tìm nhà tuyển dụng, và hỗ trợ sau khi sang Đức."
    }
];
