// Employer Portal Data
import type { GermanLevel } from '../types';

export interface Employer {
    id: string;
    companyName: string;
    contactPerson: string;
    email: string;
    phone: string;
    city: string;
    country: string;
    industry: string;
    description: string;
    logo?: string;
    createdAt: string;
}

export interface JobPosting {
    id: string;
    employerId: string;
    title: string;
    titleDE: string;
    industry: string;
    city: string;
    salary: string;
    requirements: string[];
    description: string;
    languageLevel: GermanLevel;
    positions: number;
    status: "active" | "paused" | "closed";
    createdAt: string;
    applications: number;
}

export interface Candidate {
    id: string;
    name: string;
    email: string;
    phone: string;
    age: number;
    education: string;
    languageLevel: GermanLevel;
    careerQuizResult?: string;
    experience: string[];
    matchScore?: number;
}

// Mock data
export let employers: Employer[] = [
    {
        id: "emp_1",
        companyName: "Klinikum München",
        contactPerson: "Dr. Hans Schmidt",
        email: "hr@klinikum-muenchen.de",
        phone: "+49 89 123456",
        city: "München",
        country: "Germany",
        industry: "Healthcare",
        description: "Một trong những bệnh viện lớn nhất tại Bayern, chuyên đào tạo điều dưỡng viên quốc tế.",
        createdAt: "2024-01-15",
    },
    {
        id: "emp_2",
        companyName: "Hotel Adlon Kempinski",
        contactPerson: "Maria Weber",
        email: "career@adlon.de",
        phone: "+49 30 226111",
        city: "Berlin",
        country: "Germany",
        industry: "Hospitality",
        description: "Khách sạn 5 sao hàng đầu Berlin, cần tuyển nhân viên khách sạn và đầu bếp.",
        createdAt: "2024-02-20",
    },
];

export let jobPostings: JobPosting[] = [
    {
        id: "job_1",
        employerId: "emp_1",
        title: "Điều dưỡng viên",
        titleDE: "Pflegefachmann/frau",
        industry: "Healthcare",
        city: "München",
        salary: "2.800 - 3.500 EUR/tháng",
        requirements: ["Tốt nghiệp THPT", "Tiếng Đức B1", "Sức khỏe tốt", "18-28 tuổi"],
        description: "Làm việc tại các khoa lâm sàng, chăm sóc bệnh nhân, hỗ trợ bác sĩ.",
        languageLevel: "B1",
        positions: 15,
        status: "active",
        createdAt: "2024-03-01",
        applications: 23,
    },
    {
        id: "job_2",
        employerId: "emp_2",
        title: "Nhân viên khách sạn",
        titleDE: "Hotelfachmann/frau",
        industry: "Hospitality",
        city: "Berlin",
        salary: "2.200 - 2.800 EUR/tháng",
        requirements: ["Tốt nghiệp THPT", "Tiếng Đức B1", "Giao tiếp tốt", "Ngoại hình ưa nhìn"],
        description: "Làm việc tại lễ tân, phục vụ phòng, tổ chức sự kiện.",
        languageLevel: "B1",
        positions: 8,
        status: "active",
        createdAt: "2024-03-05",
        applications: 15,
    },
    {
        id: "job_3",
        employerId: "emp_2",
        title: "Đầu bếp",
        titleDE: "Koch/Köchin",
        industry: "Hospitality",
        city: "Berlin",
        salary: "2.400 - 3.200 EUR/tháng",
        requirements: ["Kinh nghiệm nấu ăn", "Tiếng Đức A2", "Chịu được áp lực"],
        description: "Chuẩn bị món ăn tại nhà hàng 5 sao, làm việc dưới sự hướng dẫn của bếp trưởng.",
        languageLevel: "A2",
        positions: 5,
        status: "active",
        createdAt: "2024-03-10",
        applications: 12,
    },
];

export let candidates: Candidate[] = [
    {
        id: "cand_1",
        name: "Nguyễn Văn An",
        email: "an.nguyen@gmail.com",
        phone: "0901234567",
        age: 22,
        education: "Cao đẳng Y tế",
        languageLevel: "B1",
        careerQuizResult: "nursing",
        experience: ["1 năm thực tập tại bệnh viện", "Chứng chỉ sơ cấp cứu"],
        matchScore: 95,
    },
    {
        id: "cand_2",
        name: "Trần Thị Mai",
        email: "mai.tran@gmail.com",
        phone: "0912345678",
        age: 24,
        education: "Đại học Du lịch",
        languageLevel: "B1",
        careerQuizResult: "hotel",
        experience: ["2 năm làm lễ tân khách sạn", "Tiếng Anh giao tiếp tốt"],
        matchScore: 88,
    },
    {
        id: "cand_3",
        name: "Lê Hoàng Nam",
        email: "nam.le@gmail.com",
        phone: "0923456789",
        age: 20,
        education: "Tốt nghiệp THPT",
        languageLevel: "A2",
        careerQuizResult: "chef",
        experience: ["Đam mê nấu ăn", "Tự học làm bánh"],
        matchScore: 75,
    },
];

// Simple matching algorithm
export function calculateMatchScore(candidate: Candidate, job: JobPosting): number {
    let score = 0;

    // Language level match
    const levels = ["A1", "A2", "B1", "B2"];
    const candidateLevel = levels.indexOf(candidate.languageLevel);
    const jobLevel = levels.indexOf(job.languageLevel);
    if (candidateLevel >= jobLevel) {
        score += 40;
    } else if (candidateLevel === jobLevel - 1) {
        score += 20;
    }

    // Career quiz result match
    const industryMatch: Record<string, string[]> = {
        "Healthcare": ["nursing"],
        "Hospitality": ["hotel", "chef"],
        "IT": ["it"],
        "Engineering": ["mechanic", "electronics"],
    };
    if (candidate.careerQuizResult && industryMatch[job.industry]?.includes(candidate.careerQuizResult)) {
        score += 30;
    }

    // Age (prefer 20-25)
    if (candidate.age >= 20 && candidate.age <= 25) {
        score += 15;
    } else if (candidate.age >= 18 && candidate.age <= 28) {
        score += 10;
    }

    // Experience bonus
    if (candidate.experience.length > 0) {
        score += Math.min(candidate.experience.length * 5, 15);
    }

    return Math.min(score, 100);
}

// CRUD operations
export function getEmployerById(id: string): Employer | undefined {
    return employers.find(e => e.id === id);
}

export function getJobsByEmployer(employerId: string): JobPosting[] {
    return jobPostings.filter(j => j.employerId === employerId);
}

export function getActiveJobs(): JobPosting[] {
    return jobPostings.filter(j => j.status === "active");
}

export function addJob(job: Omit<JobPosting, 'id' | 'createdAt' | 'applications'>): JobPosting {
    const newJob: JobPosting = {
        ...job,
        id: `job_${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
        applications: 0,
    };
    jobPostings.push(newJob);
    return newJob;
}

export function updateJob(id: string, updates: Partial<JobPosting>): JobPosting | null {
    const index = jobPostings.findIndex(j => j.id === id);
    if (index === -1) return null;
    jobPostings[index] = { ...jobPostings[index], ...updates };
    return jobPostings[index];
}
