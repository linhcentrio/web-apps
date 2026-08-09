// German Tutor Data - Scenarios, Responses, and Grammar Rules

export interface Scenario {
    id: string;
    name: string;
    nameDE: string;
    icon: string;
    description: string;
    level: "A1" | "A2" | "B1";
    starterPrompt: string;
    vocabulary: VocabItem[];
}

export interface VocabItem {
    de: string;
    vi: string;
    example?: string;
}

export interface TutorMessage {
    id: string;
    role: "user" | "tutor";
    content: string;
    translation?: string;
    corrections?: Correction[];
    vocabulary?: VocabItem[];
    timestamp: string;
}

export interface Correction {
    original: string;
    corrected: string;
    explanation: string;
}

// Practice scenarios
export const scenarios: Scenario[] = [
    {
        id: "hospital",
        name: "Tại bệnh viện",
        nameDE: "Im Krankenhaus",
        icon: "🏥",
        description: "Luyện tập hội thoại khi đi khám bệnh hoặc làm việc tại bệnh viện",
        level: "A2",
        starterPrompt: "Guten Tag! Ich bin Schwester Anna. Wie kann ich Ihnen helfen?",
        vocabulary: [
            { de: "der Arzt", vi: "bác sĩ", example: "Der Arzt kommt gleich." },
            { de: "die Krankenschwester", vi: "y tá", example: "Die Krankenschwester hilft mir." },
            { de: "das Krankenhaus", vi: "bệnh viện", example: "Ich arbeite im Krankenhaus." },
            { de: "die Schmerzen", vi: "đau", example: "Ich habe Kopfschmerzen." },
            { de: "das Medikament", vi: "thuốc", example: "Nehmen Sie dieses Medikament." },
            { de: "der Patient", vi: "bệnh nhân", example: "Der Patient schläft." },
        ],
    },
    {
        id: "supermarket",
        name: "Đi siêu thị",
        nameDE: "Im Supermarkt",
        icon: "🛒",
        description: "Mua sắm và hỏi giá tại siêu thị",
        level: "A1",
        starterPrompt: "Guten Tag! Willkommen im Supermarkt. Kann ich Ihnen helfen?",
        vocabulary: [
            { de: "der Einkaufswagen", vi: "xe đẩy", example: "Ich brauche einen Einkaufswagen." },
            { de: "die Kasse", vi: "quầy tính tiền", example: "Die Kasse ist dort drüben." },
            { de: "das Obst", vi: "trái cây", example: "Das Obst ist frisch." },
            { de: "das Gemüse", vi: "rau củ", example: "Ich kaufe viel Gemüse." },
            { de: "der Preis", vi: "giá", example: "Was ist der Preis?" },
            { de: "die Rechnung", vi: "hóa đơn", example: "Kann ich die Rechnung haben?" },
        ],
    },
    {
        id: "restaurant",
        name: "Nhà hàng",
        nameDE: "Im Restaurant",
        icon: "🍽️",
        description: "Gọi món và thanh toán tại nhà hàng",
        level: "A1",
        starterPrompt: "Guten Abend! Herzlich willkommen. Haben Sie reserviert?",
        vocabulary: [
            { de: "die Speisekarte", vi: "thực đơn", example: "Kann ich die Speisekarte haben?" },
            { de: "das Getränk", vi: "đồ uống", example: "Was möchten Sie trinken?" },
            { de: "die Vorspeise", vi: "món khai vị", example: "Als Vorspeise nehme ich Suppe." },
            { de: "das Hauptgericht", vi: "món chính", example: "Das Hauptgericht ist lecker." },
            { de: "die Nachspeise", vi: "tráng miệng", example: "Möchten Sie eine Nachspeise?" },
            { de: "die Rechnung", vi: "hóa đơn", example: "Die Rechnung, bitte." },
        ],
    },
    {
        id: "office",
        name: "Văn phòng",
        nameDE: "Im Büro",
        icon: "💼",
        description: "Giao tiếp với đồng nghiệp và sếp",
        level: "B1",
        starterPrompt: "Guten Morgen! Schön, dass Sie da sind. Wie war Ihr Wochenende?",
        vocabulary: [
            { de: "der Kollege", vi: "đồng nghiệp", example: "Mein Kollege hilft mir." },
            { de: "die Besprechung", vi: "cuộc họp", example: "Die Besprechung ist um 10 Uhr." },
            { de: "der Termin", vi: "lịch hẹn", example: "Ich habe einen Termin." },
            { de: "die E-Mail", vi: "email", example: "Ich schicke Ihnen eine E-Mail." },
            { de: "das Projekt", vi: "dự án", example: "Das Projekt ist wichtig." },
            { de: "die Pause", vi: "nghỉ giải lao", example: "Machen wir eine Pause?" },
        ],
    },
    {
        id: "transport",
        name: "Phương tiện",
        nameDE: "Öffentliche Verkehrsmittel",
        icon: "🚃",
        description: "Mua vé và hỏi đường tàu/xe buýt",
        level: "A2",
        starterPrompt: "Guten Tag! Kann ich Ihnen bei der Fahrkarte helfen?",
        vocabulary: [
            { de: "die Fahrkarte", vi: "vé", example: "Eine Fahrkarte nach Berlin, bitte." },
            { de: "der Bahnhof", vi: "ga tàu", example: "Wo ist der Bahnhof?" },
            { de: "die Haltestelle", vi: "trạm xe buýt", example: "Die nächste Haltestelle ist dort." },
            { de: "der Zug", vi: "tàu hỏa", example: "Der Zug kommt in 5 Minuten." },
            { de: "umsteigen", vi: "đổi tàu/xe", example: "Sie müssen in München umsteigen." },
            { de: "die Verspätung", vi: "trễ", example: "Der Zug hat Verspätung." },
        ],
    },
];

// Common grammar corrections
const grammarRules: Record<string, { pattern: RegExp; correction: string; explanation: string }[]> = {
    articles: [
        { pattern: /\bein Mann\b/gi, correction: "ein Mann", explanation: "Mann là danh từ giống đực (der Mann)" },
        { pattern: /\bein Frau\b/gi, correction: "eine Frau", explanation: "Frau là danh từ giống cái, cần dùng 'eine'" },
        { pattern: /\bein Kind\b/gi, correction: "ein Kind", explanation: "Kind là danh từ trung tính (das Kind)" },
    ],
    verbs: [
        { pattern: /\bIch bin gut\b/gi, correction: "Es geht mir gut", explanation: "Để nói 'tôi khỏe', dùng 'Es geht mir gut'" },
        { pattern: /\bIch habe \d+ Jahre\b/gi, correction: "Ich bin ... Jahre alt", explanation: "Tiếng Đức dùng 'sein' (là) thay vì 'haben' (có) với tuổi" },
    ],
    wordOrder: [
        { pattern: /\bIch gestern habe\b/gi, correction: "Ich habe gestern", explanation: "Động từ chia luôn ở vị trí thứ 2" },
    ],
};

// Simulated AI responses based on scenario and user input
export function generateTutorResponse(scenario: Scenario, userMessage: string): TutorMessage {
    const corrections: Correction[] = [];
    const vocabulary: VocabItem[] = [];

    // Check for grammar issues
    Object.values(grammarRules).flat().forEach(rule => {
        if (rule.pattern.test(userMessage)) {
            corrections.push({
                original: userMessage.match(rule.pattern)?.[0] || "",
                corrected: rule.correction,
                explanation: rule.explanation,
            });
        }
    });

    // Find relevant vocabulary
    scenario.vocabulary.forEach(vocab => {
        if (userMessage.toLowerCase().includes(vocab.de.toLowerCase().replace(/^(der|die|das)\s+/i, ""))) {
            vocabulary.push(vocab);
        }
    });

    // Generate contextual response based on scenario
    let response = "";
    let translation = "";

    if (scenario.id === "hospital") {
        if (userMessage.toLowerCase().includes("schmerz") || userMessage.toLowerCase().includes("weh")) {
            response = "Oje, das tut mir leid. Wo tut es weh? Haben Sie Fieber?";
            translation = "Ồ, tôi rất tiếc. Đau ở đâu vậy? Bạn có bị sốt không?";
        } else if (userMessage.toLowerCase().includes("hallo") || userMessage.toLowerCase().includes("guten")) {
            response = "Guten Tag! Haben Sie einen Termin beim Arzt?";
            translation = "Xin chào! Bạn có hẹn với bác sĩ không?";
        } else {
            response = "Ich verstehe. Der Arzt wird Sie gleich untersuchen. Bitte nehmen Sie im Wartezimmer Platz.";
            translation = "Tôi hiểu. Bác sĩ sẽ khám cho bạn ngay. Vui lòng ngồi đợi ở phòng chờ.";
        }
    } else if (scenario.id === "supermarket") {
        if (userMessage.toLowerCase().includes("preis") || userMessage.toLowerCase().includes("kosten")) {
            response = "Das kostet 2,50 Euro. Möchten Sie noch etwas?";
            translation = "Cái này giá 2,50 Euro. Bạn cần gì nữa không?";
        } else if (userMessage.toLowerCase().includes("wo") || userMessage.toLowerCase().includes("finden")) {
            response = "Das finden Sie in Gang 3, gleich neben dem Kühlregal.";
            translation = "Bạn sẽ tìm thấy ở lối đi số 3, ngay bên cạnh tủ lạnh.";
        } else {
            response = "Sehr gut! Kann ich Ihnen noch bei etwas helfen?";
            translation = "Rất tốt! Tôi có thể giúp gì nữa không?";
        }
    } else if (scenario.id === "restaurant") {
        if (userMessage.toLowerCase().includes("bestell") || userMessage.toLowerCase().includes("nehme")) {
            response = "Ausgezeichnete Wahl! Möchten Sie dazu etwas trinken?";
            translation = "Lựa chọn tuyệt vời! Bạn muốn uống gì cùng không?";
        } else if (userMessage.toLowerCase().includes("rechnung") || userMessage.toLowerCase().includes("zahlen")) {
            response = "Natürlich, ich bringe Ihnen die Rechnung. Zahlen Sie bar oder mit Karte?";
            translation = "Dĩ nhiên, tôi sẽ mang hóa đơn cho bạn. Bạn trả tiền mặt hay thẻ?";
        } else {
            response = "Sehr gerne! Unsere Spezialität heute ist Schnitzel mit Kartoffelsalat.";
            translation = "Rất vui! Món đặc biệt hôm nay là Schnitzel với salad khoai tây.";
        }
    } else if (scenario.id === "office") {
        if (userMessage.toLowerCase().includes("meeting") || userMessage.toLowerCase().includes("besprechung")) {
            response = "Die Besprechung beginnt um 14 Uhr im Konferenzraum. Vergessen Sie nicht, die Unterlagen mitzubringen.";
            translation = "Cuộc họp bắt đầu lúc 14h ở phòng họp. Đừng quên mang theo tài liệu.";
        } else {
            response = "Verstehe. Können wir das später besprechen? Ich habe gerade viel zu tun.";
            translation = "Hiểu rồi. Chúng ta có thể nói chuyện sau được không? Tôi đang bận.";
        }
    } else if (scenario.id === "transport") {
        if (userMessage.toLowerCase().includes("fahrkarte") || userMessage.toLowerCase().includes("ticket")) {
            response = "Eine einfache oder eine Hin- und Rückfahrkarte? Erste oder zweite Klasse?";
            translation = "Vé một chiều hay khứ hồi? Hạng nhất hay hạng hai?";
        } else if (userMessage.toLowerCase().includes("wann") || userMessage.toLowerCase().includes("zeit")) {
            response = "Der nächste Zug fährt in 10 Minuten von Gleis 5 ab.";
            translation = "Chuyến tàu tiếp theo khởi hành trong 10 phút từ đường ray số 5.";
        } else {
            response = "Gerne! Wohin möchten Sie fahren?";
            translation = "Với niềm vui! Bạn muốn đi đâu?";
        }
    } else {
        response = "Das ist interessant. Können Sie mir mehr erzählen?";
        translation = "Thú vị đấy. Bạn có thể kể thêm không?";
    }

    return {
        id: `msg_${Date.now()}`,
        role: "tutor",
        content: response,
        translation,
        corrections: corrections.length > 0 ? corrections : undefined,
        vocabulary: vocabulary.length > 0 ? vocabulary : undefined,
        timestamp: new Date().toISOString(),
    };
}

// Useful phrases for each level
export const usefulPhrases = {
    A1: [
        { de: "Wie geht es Ihnen?", vi: "Bạn khỏe không?" },
        { de: "Ich verstehe nicht.", vi: "Tôi không hiểu." },
        { de: "Können Sie bitte wiederholen?", vi: "Bạn có thể lặp lại được không?" },
        { de: "Wie sagt man ... auf Deutsch?", vi: "... tiếng Đức nói như thế nào?" },
        { de: "Entschuldigung!", vi: "Xin lỗi!" },
    ],
    A2: [
        { de: "Könnten Sie mir bitte helfen?", vi: "Bạn có thể giúp tôi được không?" },
        { de: "Ich hätte gerne...", vi: "Tôi muốn..." },
        { de: "Was bedeutet das?", vi: "Điều đó có nghĩa là gì?" },
        { de: "Ich bin mir nicht sicher.", vi: "Tôi không chắc lắm." },
    ],
    B1: [
        { de: "Meiner Meinung nach...", vi: "Theo ý kiến của tôi..." },
        { de: "Es wäre schön, wenn...", vi: "Sẽ tốt nếu..." },
        { de: "Ich stimme zu, aber...", vi: "Tôi đồng ý, nhưng..." },
    ],
};

// Get scenario by ID
export function getScenarioById(id: string): Scenario | undefined {
    return scenarios.find(s => s.id === id);
}
