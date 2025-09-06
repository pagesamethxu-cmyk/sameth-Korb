
import { ReportType, UrgencyLevel } from './types';

export const REPORT_TYPES = [
    { id: ReportType.SPAM, icon: 'fa-ban', description: 'Misleading or deceptive content' },
    { id: ReportType.HARASSMENT, icon: 'fa-exclamation-triangle', description: 'Bullying or threatening behavior' },
    { id: ReportType.VIOLENCE, icon: 'fa-fist-raised', description: 'Content promoting violence' },
    { id: ReportType.FALSE_INFO, icon: 'fa-info-circle', description: 'Misinformation or fake news' },
    { id: ReportType.HATE_SPEECH, icon: 'fa-comment-slash', description: 'Attacks based on identity' },
    { id: ReportType.OTHER, icon: 'fa-ellipsis-h', description: 'Other policy violations' },
];

export const URGENCY_LEVELS = [
    { id: UrgencyLevel.LOW, icon: 'fa-clock', color: 'text-green-600' },
    { id: UrgencyLevel.MEDIUM, icon: 'fa-exclamation-circle', color: 'text-yellow-600' },
    { id: UrgencyLevel.HIGH, icon: 'fa-skull-crossbones', color: 'text-red-600' },
];

export const INFO_ITEMS = [
    { icon: 'fa-shield-alt', title: 'How Reporting Works', content: "When you report content to Facebook, it's reviewed against our Community Standards. Reports are anonymous, so the account you report won't see who reported them." },
    { icon: 'fa-clock', title: 'Review Process', content: 'Our review teams work 24/7 to review things you report. The time it takes to review something depends on the complexity of the issue and the availability of our reviewers.' },
    { icon: 'fa-envelope', title: 'Follow Up', content: "You can check the status of your report in your Support Inbox. We'll notify you there when we've reviewed the content you reported." },
    { icon: 'fa-ban', title: 'What Happens Next', content: "If we find that the content doesn't follow our standards, we'll remove it. We may also warn or disable the account responsible, depending on the severity of the violation." },
    { icon: 'fa-lock', title: 'Your Privacy', content: 'Your report is anonymous. The account you report won\'t see who reported them. We don\'t share your personal information with other users.' },
];
