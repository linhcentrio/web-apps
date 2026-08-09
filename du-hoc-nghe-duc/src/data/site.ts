// Site configuration
export const siteConfig = {
    name: "NgheDuc",
    fullName: "NgheDuc Global Mobility Platform",
    description: "Nền tảng tư vấn du học, xuất khẩu lao động, việc làm tay nghề và định cư đa thị trường",
    tagline: "Tìm lộ trình quốc tế phù hợp với hồ sơ của bạn",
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
    { href: "/thi-truong", label: "Thị trường" },
    { href: "/chuong-trinh", label: "Chương trình" },
    { href: "/nganh-nghe", label: "Ngành nghề" },
    { href: "/lo-trinh", label: "Lộ trình" },
    { href: "/career-quiz", label: "Quiz AI" },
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
        title: "Đánh giá hồ sơ",
        description: "Rà soát tuổi, học vấn, ngoại ngữ, tài chính, kinh nghiệm và mục tiêu đi học/làm/định cư",
        duration: "1-2 tuần",
        icon: "📋"
    },
    {
        step: 2,
        title: "Chọn thị trường & lộ trình",
        description: "So sánh Đức, Nhật, Hàn, Đài Loan, Canada, Mỹ, Úc theo chi phí, điều kiện và cơ hội dài hạn",
        duration: "1-3 tuần",
        icon: "📚"
    },
    {
        step: 3,
        title: "Ngoại ngữ & hồ sơ",
        description: "Chuẩn bị ngôn ngữ, giấy tờ, CV, tài chính, hợp đồng/trường/job offer theo từng quốc gia",
        duration: "3-12 tháng",
        icon: "📄"
    },
    {
        step: 4,
        title: "Phỏng vấn & visa",
        description: "Luyện phỏng vấn, nộp hồ sơ visa, theo dõi bổ sung giấy tờ và cập nhật tiến độ case",
        duration: "1-4 tháng",
        icon: "✈️"
    },
    {
        step: 5,
        title: "Xuất cảnh & theo dõi dài hạn",
        description: "Hỗ trợ trước bay, ổn định ban đầu, theo dõi học tập/làm việc và kế hoạch gia hạn/định cư",
        duration: "Sau bay",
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
        question: "Nên chọn Đức, Nhật, Hàn, Đài Loan, Canada hay Mỹ?",
        answer: "Không có thị trường tốt nhất cho tất cả mọi người. Lựa chọn phụ thuộc vào tuổi, học vấn, ngoại ngữ, tài chính, kinh nghiệm, mục tiêu thu nhập và mong muốn định cư. Nền tảng sẽ so sánh và đề xuất lộ trình phù hợp với hồ sơ của bạn."
    },
    {
        question: "Du học, du học nghề và xuất khẩu lao động khác nhau thế nào?",
        answer: "Du học ưu tiên bằng cấp và cơ hội sau tốt nghiệp; du học nghề gắn học với thực hành và thu nhập sớm; xuất khẩu lao động tập trung đi làm theo hợp đồng, thời gian xử lý nhanh và tích lũy tài chính."
    },
    {
        question: "Mất bao lâu để xuất cảnh?",
        answer: "Tùy thị trường và lộ trình: Đài Loan/Nhật/Hàn có thể 3-12 tháng, Đức thường 10-15 tháng nếu cần học tiếng, Canada/Mỹ/Úc thường 6-18 tháng tùy intake và hồ sơ tài chính."
    },
    {
        question: "Thị trường nào có cơ hội định cư tốt?",
        answer: "Canada, Úc và Đức thường có lộ trình định cư rõ hơn nếu chọn đúng ngành, đúng tỉnh bang/bang hoặc đúng visa lao động. Mỹ cạnh tranh hơn, Nhật/Hàn/Đài Loan cần kế hoạch chuyển đổi visa dài hạn."
    },
    {
        question: "NgheDuc hỗ trợ những gì?",
        answer: "Chúng tôi hỗ trợ đánh giá hồ sơ, chọn thị trường/lộ trình, đào tạo ngoại ngữ qua đối tác, chuẩn bị hồ sơ, kết nối trường/job/agency, luyện phỏng vấn, visa và theo dõi tiến độ sau khi nộp."
    }
];
