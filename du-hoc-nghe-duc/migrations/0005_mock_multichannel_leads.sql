-- Mock multi-channel leads for CRM/UAT testing.
INSERT OR IGNORE INTO leads (id, agency_id, name, phone, email, career, message, source, stage, score, created_at, updated_at) VALUES
('lead-mock-form-1', 'agency-1', 'Tran Minh Anh', '0987654321', 'minhanh@example.com', 'nursing', 'Dang ky tu form website: quan tam dieu duong Berlin, co bang THPT, tieng Duc A1.

[tracking] source=website_form | campaign=homepage-cta | landing=/dang-ky', 'website_form', 'new', 85, '2026-05-03T00:00:00.000Z', '2026-05-03T00:00:00.000Z'),
('lead-mock-chatbot-1', 'agency-1', 'Le Quang Huy', '0977001122', 'huy.le@example.com', 'mechanic', 'AI chatbot summary: ung vien hoi ve co khi, luong hoc nghe, can lo trinh A2 len B1. Muon counselor goi sau 19h.

[tracking] source=chatbot | landing=/', 'chatbot', 'contacted', 92, '2026-05-03T00:00:00.000Z', '2026-05-03T00:00:00.000Z'),
('lead-mock-facebook-1', 'agency-1', 'Pham Thu Trang', '0966333444', 'trang.pham@example.com', 'hotel', 'Fanpage chat: da inbox Facebook, hoi nganh nha hang khach san va chi phi ban dau.

[tracking] source=facebook | campaign=fanpage-inbox | referrer=facebook.com/ngheduc', 'facebook', 'qualified', 88, '2026-05-03T00:00:00.000Z', '2026-05-03T00:00:00.000Z'),
('lead-mock-zalo-1', 'agency-1', 'Nguyen Duc Nam', '0944555666', 'nam.nguyen@example.com', 'electronic', 'Zalo chat: gui anh bang THPT, quan tam dien tu/tu dong hoa, can kiem tra tuoi va suc khoe.

[tracking] source=zalo | campaign=zalo-oa', 'zalo', 'proposal', 90, '2026-05-03T00:00:00.000Z', '2026-05-03T00:00:00.000Z');
