// Career Quiz Data - Questions and Career Profiles for Ausbildung
import { careerProfiles, type CareerProfile } from './careers';

export interface QuizQuestion {
    id: string;
    category: "personality" | "health" | "preference" | "skills";
    question: string;
    options: QuizOption[];
}

export interface QuizOption {
    id: string;
    text: string;
    scores: Record<string, number>; // career_id -> score
}

export interface QuizResult {
    topCareers: { career: CareerProfile; score: number; percentage: number }[];
    answers: Record<string, string>; // questionId -> optionId
    completedAt: string;
}

// Quiz questions
export const quizQuestions: QuizQuestion[] = [
    // Personality questions
    {
        id: "p1",
        category: "personality",
        question: "Bạn thích làm việc trong môi trường nào?",
        options: [
            { id: "p1a", text: "Văn phòng, ngồi máy tính", scores: { it: 3, electronics: 1 } },
            { id: "p1b", text: "Bệnh viện, chăm sóc người khác", scores: { nursing: 3 } },
            { id: "p1c", text: "Nhà hàng, khách sạn sang trọng", scores: { hotel: 3, chef: 2 } },
            { id: "p1d", text: "Nhà máy, xưởng sản xuất", scores: { mechanic: 3, electronics: 2 } },
        ],
    },
    {
        id: "p2",
        category: "personality",
        question: "Bạn giỏi và thích làm gì nhất?",
        options: [
            { id: "p2a", text: "Giao tiếp, chăm sóc khách hàng", scores: { hotel: 3, nursing: 2 } },
            { id: "p2b", text: "Sửa chữa, lắp ráp đồ vật", scores: { mechanic: 3, electronics: 3 } },
            { id: "p2c", text: "Nấu ăn, sáng tạo món mới", scores: { chef: 3 } },
            { id: "p2d", text: "Giải quyết vấn đề, làm việc với máy tính", scores: { it: 3 } },
        ],
    },
    {
        id: "p3",
        category: "personality",
        question: "Bạn thích làm việc một mình hay theo nhóm?",
        options: [
            { id: "p3a", text: "Thích làm việc độc lập", scores: { it: 2, electronics: 1 } },
            { id: "p3b", text: "Thích làm việc nhóm nhỏ", scores: { mechanic: 2, chef: 2 } },
            { id: "p3c", text: "Thích giao tiếp với nhiều người", scores: { hotel: 3, nursing: 2 } },
            { id: "p3d", text: "Tùy tình huống", scores: { nursing: 1, hotel: 1, it: 1 } },
        ],
    },
    // Health questions
    {
        id: "h1",
        category: "health",
        question: "Bạn có thể đứng/di chuyển liên tục 8 tiếng không?",
        options: [
            { id: "h1a", text: "Có, sức khỏe rất tốt", scores: { nursing: 2, hotel: 2, chef: 2, mechanic: 2 } },
            { id: "h1b", text: "Được nhưng mệt", scores: { nursing: 1, hotel: 1 } },
            { id: "h1c", text: "Không, thích ngồi làm việc", scores: { it: 3 } },
        ],
    },
    {
        id: "h2",
        category: "health",
        question: "Bạn có ngại làm ca đêm hoặc cuối tuần không?",
        options: [
            { id: "h2a", text: "Không ngại", scores: { nursing: 2, hotel: 2, chef: 2 } },
            { id: "h2b", text: "Chấp nhận được", scores: { nursing: 1, hotel: 1 } },
            { id: "h2c", text: "Muốn làm giờ hành chính", scores: { it: 3, mechanic: 2, electronics: 2 } },
        ],
    },
    // Preference questions
    {
        id: "pref1",
        category: "preference",
        question: "Điều gì quan trọng nhất với bạn?",
        options: [
            { id: "pref1a", text: "Lương cao nhất có thể", scores: { it: 3, mechanic: 3, electronics: 2 } },
            { id: "pref1b", text: "Công việc ý nghĩa, giúp đỡ người khác", scores: { nursing: 3 } },
            { id: "pref1c", text: "Môi trường làm việc đẹp, sang trọng", scores: { hotel: 3 } },
            { id: "pref1d", text: "Được sáng tạo, tự do", scores: { chef: 3, it: 2 } },
        ],
    },
    {
        id: "pref2",
        category: "preference",
        question: "Bạn muốn làm việc ở đâu tại Đức?",
        options: [
            { id: "pref2a", text: "Thành phố lớn (Berlin, Munich)", scores: { it: 2, hotel: 2 } },
            { id: "pref2b", text: "Vùng nông thôn, yên tĩnh", scores: { nursing: 2, mechanic: 1 } },
            { id: "pref2c", text: "Không quan trọng lắm", scores: { nursing: 1, hotel: 1, it: 1, mechanic: 1 } },
        ],
    },
    // Skills questions
    {
        id: "s1",
        category: "skills",
        question: "Trình độ học vấn của bạn?",
        options: [
            { id: "s1a", text: "Tốt nghiệp THPT", scores: { nursing: 1, hotel: 1, chef: 1, mechanic: 1, electronics: 1, it: 1 } },
            { id: "s1b", text: "Cao đẳng / Đại học", scores: { it: 2, electronics: 2 } },
            { id: "s1c", text: "Đã có chứng chỉ nghề", scores: { nursing: 2, chef: 2, mechanic: 2 } },
        ],
    },
    {
        id: "s2",
        category: "skills",
        question: "Bạn đã biết tiếng Đức chưa?",
        options: [
            { id: "s2a", text: "Chưa biết gì", scores: { nursing: 1, hotel: 1, it: 1, mechanic: 1 } },
            { id: "s2b", text: "Đang học A1-A2", scores: { nursing: 2, hotel: 2 } },
            { id: "s2c", text: "Đã có B1 trở lên", scores: { nursing: 3, hotel: 3, it: 2 } },
        ],
    },
    {
        id: "s3",
        category: "skills",
        question: "Bạn có kinh nghiệm làm việc trong lĩnh vực nào?",
        options: [
            { id: "s3a", text: "Y tế / Chăm sóc sức khỏe", scores: { nursing: 3 } },
            { id: "s3b", text: "Nhà hàng / Khách sạn / Du lịch", scores: { hotel: 3, chef: 2 } },
            { id: "s3c", text: "Kỹ thuật / Cơ khí / Điện", scores: { mechanic: 3, electronics: 3 } },
            { id: "s3d", text: "IT / Văn phòng", scores: { it: 3 } },
            { id: "s3e", text: "Chưa có kinh nghiệm", scores: { nursing: 1, hotel: 1, it: 1 } },
        ],
    },
];

// Calculate career scores from quiz answers
export function calculateCareerScores(answers: Record<string, string>): QuizResult {
    const scores: Record<string, number> = {};

    // Initialize scores
    careerProfiles.forEach(career => {
        scores[career.id] = 0;
    });

    // Calculate scores from answers
    Object.entries(answers).forEach(([questionId, optionId]) => {
        const question = quizQuestions.find(q => q.id === questionId);
        if (!question) return;

        const option = question.options.find(o => o.id === optionId);
        if (!option) return;

        Object.entries(option.scores).forEach(([careerId, score]) => {
            scores[careerId] = (scores[careerId] || 0) + score;
        });
    });

    // Find max score for percentage calculation
    const maxScore = Math.max(...Object.values(scores), 1);

    // Sort careers by score
    const sortedCareers = careerProfiles
        .map(career => ({
            career,
            score: scores[career.id] || 0,
            percentage: Math.round(((scores[career.id] || 0) / maxScore) * 100),
        }))
        .sort((a, b) => b.score - a.score);

    return {
        topCareers: sortedCareers.slice(0, 3),
        answers,
        completedAt: new Date().toISOString(),
    };
}

// Get question by ID
export function getQuestionById(id: string): QuizQuestion | undefined {
    return quizQuestions.find(q => q.id === id);
}

// Get questions by category
export function getQuestionsByCategory(category: QuizQuestion['category']): QuizQuestion[] {
    return quizQuestions.filter(q => q.category === category);
}
