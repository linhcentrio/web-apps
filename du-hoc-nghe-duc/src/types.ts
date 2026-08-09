// Shared Types for the application

// Bindings for Cloudflare Workers
export type Bindings = {
    DB?: D1Database
    DOCUMENTS_BUCKET?: R2Bucket
    OPENAI_API_KEY?: string
    OPENAI_BASE_URL?: string
    OPENAI_MODEL?: string
    ROUTER9_API_KEY?: string
    AGENT_API_KEY?: string
    APP_ENV?: string
    ALLOW_DEMO_AUTH?: string
}

// German language levels
export type GermanLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2"

// Lead types
export type LeadSource = "website_form" | "chatbot" | "facebook" | "zalo" | "referral" | "phone" | "other"
export type LeadStage = "new" | "contacted" | "qualified" | "proposal" | "won" | "lost"

export interface Lead {
    id: string
    name: string
    phone: string
    email?: string
    career?: string
    message?: string
    source: LeadSource
    stage: LeadStage
    score: number
    assignedTo?: string
    notes?: string[]
    agencyId?: string
    createdAt: Date
    updatedAt: Date
    lastContactedAt?: Date
}

export interface Agency {
    id: string
    name: string
    code: string
    type: "center" | "labor_export" | "partner"
    status: "active" | "inactive"
    contactPerson: string
    phone: string
    email: string
}

// Student types
export interface StudentDocument {
    id: string
    type: string
    name: string
    url: string
    status: "pending" | "verified" | "rejected"
    uploadedAt: Date
    verifiedAt?: Date
}

export interface TimelineEvent {
    id: string
    step: string
    title: string
    description: string
    status: "pending" | "in_progress" | "completed"
    date?: Date
    completedAt?: Date
}

export interface Payment {
    id: string
    amount: number
    description: string
    paidAt: Date
    method: string
}

export interface FinancialStatus {
    totalCost: number
    paidAmount: number
    remainingAmount: number
    payments: Payment[]
}

export interface Student {
    id: string
    userId: string
    name: string
    email: string
    phone: string
    germanLevel: GermanLevel
    targetCareers: string[]
    currentStage: string
    progressPercentage: number
    documents: StudentDocument[]
    timeline: TimelineEvent[]
    financialStatus?: FinancialStatus
    createdAt: Date
    updatedAt: Date
}
