// Community Forum Data

export interface ForumCategory {
    id: string
    name: string
    nameDE: string
    icon: string
    color: string
    description: string
    postCount: number
}

export interface ForumPost {
    id: string
    categoryId: string
    title: string
    content: string
    authorName: string
    authorAvatar?: string
    createdAt: string
    likes: number
    replies: number
    views: number
    tags: string[]
    isPinned?: boolean
}

export const forumCategories: ForumCategory[] = [
    {
        id: "life-in-germany",
        name: "Cuộc sống tại Đức",
        nameDE: "Leben in Deutschland",
        icon: "🏠",
        color: "blue",
        description: "Chia sẻ kinh nghiệm sống, văn hóa, và cuộc sống hàng ngày tại Đức",
        postCount: 156
    },
    {
        id: "german-learning",
        name: "Học tiếng Đức",
        nameDE: "Deutsch lernen",
        icon: "📚",
        color: "green",
        description: "Mẹo học tiếng Đức, tài liệu, và hỗ trợ lẫn nhau",
        postCount: 243
    },
    {
        id: "career-advice",
        name: "Tư vấn nghề nghiệp",
        nameDE: "Karriereberatung",
        icon: "💼",
        color: "purple",
        description: "Thảo luận về nghề nghiệp, cơ hội việc làm, và phát triển sự nghiệp",
        postCount: 89
    },
    {
        id: "visa-documents",
        name: "Visa & Giấy tờ",
        nameDE: "Visa & Dokumente",
        icon: "📋",
        color: "orange",
        description: "Hỏi đáp về thủ tục visa, giấy tờ, và quy trình pháp lý",
        postCount: 178
    },
    {
        id: "introductions",
        name: "Giới thiệu bản thân",
        nameDE: "Vorstellungen",
        icon: "👋",
        color: "pink",
        description: "Chào hỏi và làm quen với các thành viên mới",
        postCount: 312
    }
]

export const forumPosts: ForumPost[] = [
    {
        id: "post-1",
        categoryId: "life-in-germany",
        title: "Kinh nghiệm thuê nhà ở München cho sinh viên",
        content: "Xin chào mọi người, mình mới sang München được 2 tháng và muốn chia sẻ kinh nghiệm thuê nhà. Đầu tiên, các bạn nên bắt đầu tìm kiếm từ các trang như WG-Gesucht, ImmoScout24...",
        authorName: "Minh Tú",
        createdAt: "2025-01-15T10:30:00Z",
        likes: 45,
        replies: 23,
        views: 567,
        tags: ["München", "thuê nhà", "sinh viên"],
        isPinned: true
    },
    {
        id: "post-2",
        categoryId: "german-learning",
        title: "Cách học từ vựng tiếng Đức hiệu quả với Anki",
        content: "Mình đã sử dụng Anki trong 6 tháng và thấy rất hiệu quả. Chia sẻ với các bạn cách setup deck và cách học hàng ngày...",
        authorName: "Hải Nam",
        createdAt: "2025-01-14T15:45:00Z",
        likes: 78,
        replies: 34,
        views: 892,
        tags: ["Anki", "từ vựng", "tips"]
    },
    {
        id: "post-3",
        categoryId: "career-advice",
        title: "Phỏng vấn Ausbildung ngành Điều dưỡng - Những câu hỏi thường gặp",
        content: "Sau khi trải qua nhiều buổi phỏng vấn, mình tổng hợp lại các câu hỏi thường gặp khi phỏng vấn Ausbildung ngành Điều dưỡng...",
        authorName: "Thu Hương",
        createdAt: "2025-01-13T09:20:00Z",
        likes: 92,
        replies: 41,
        views: 1234,
        tags: ["Ausbildung", "Điều dưỡng", "phỏng vấn"]
    },
    {
        id: "post-4",
        categoryId: "visa-documents",
        title: "Quy trình xin Aufenthaltstitel sau khi hoàn thành Ausbildung",
        content: "Chia sẻ chi tiết quy trình xin Aufenthaltstitel (giấy phép cư trú) sau khi hoàn thành Ausbildung. Các bước chuẩn bị hồ sơ...",
        authorName: "Văn Long",
        createdAt: "2025-01-12T14:00:00Z",
        likes: 56,
        replies: 28,
        views: 678,
        tags: ["Aufenthaltstitel", "visa", "hồ sơ"]
    },
    {
        id: "post-5",
        categoryId: "introductions",
        title: "Xin chào từ Berlin! Mình là học viên điều dưỡng mới",
        content: "Chào mọi người! Mình là Lan, mới sang Berlin được 1 tuần. Mình sẽ bắt đầu Ausbildung ngành Điều dưỡng vào tháng sau. Rất vui được làm quen!",
        authorName: "Ngọc Lan",
        createdAt: "2025-01-11T11:15:00Z",
        likes: 34,
        replies: 19,
        views: 245,
        tags: ["giới thiệu", "Berlin", "Điều dưỡng"]
    },
    {
        id: "post-6",
        categoryId: "german-learning",
        title: "Tài liệu ôn thi B1 Goethe - Chia sẻ miễn phí",
        content: "Mình vừa đỗ B1 Goethe tuần trước. Chia sẻ với các bạn bộ tài liệu ôn thi mình đã sử dụng. Link drive ở dưới comment...",
        authorName: "Đức Anh",
        createdAt: "2025-01-10T16:30:00Z",
        likes: 123,
        replies: 67,
        views: 1567,
        tags: ["B1", "Goethe", "tài liệu"],
        isPinned: true
    }
]

export function getPostsByCategory(categoryId: string): ForumPost[] {
    return forumPosts.filter(p => p.categoryId === categoryId)
}

export function getRecentPosts(limit: number = 10): ForumPost[] {
    return [...forumPosts]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, limit)
}

export function getPinnedPosts(): ForumPost[] {
    return forumPosts.filter(p => p.isPinned)
}
