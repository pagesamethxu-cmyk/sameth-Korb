
export enum ReportType {
    SPAM = 'Spam',
    HARASSMENT = 'Harassment',
    VIOLENCE = 'Violence',
    FALSE_INFO = 'False Information',
    HATE_SPEECH = 'Hate Speech',
    OTHER = 'Other'
}

export enum UrgencyLevel {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High'
}

export interface ReportData {
    url: string;
    type: ReportType | null;
    details: string;
    urgency: UrgencyLevel | null;
}

export interface NotificationState {
    message: string;
    type: 'success' | 'error';
}

export interface GeminiAnalysisResult {
    category: string;
    urgency: string;
    justification: string;
}
