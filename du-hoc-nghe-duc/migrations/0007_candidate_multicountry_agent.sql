-- Candidate multi-country matching fields and global marketplace demo orders
ALTER TABLE candidates ADD COLUMN english_level TEXT;
ALTER TABLE candidates ADD COLUMN japanese_level TEXT;
ALTER TABLE candidates ADD COLUMN korean_level TEXT;
ALTER TABLE candidates ADD COLUMN target_countries TEXT NOT NULL DEFAULT '["germany"]';
ALTER TABLE candidates ADD COLUMN preferred_cities TEXT NOT NULL DEFAULT '[]';
ALTER TABLE candidates ADD COLUMN budget_vnd INTEGER;
ALTER TABLE candidates ADD COLUMN earliest_departure TEXT;

UPDATE candidates
SET target_countries = '["germany","japan","korea"]',
    preferred_cities = '["Berlin","Osaka","Seoul"]',
    english_level = COALESCE(english_level, 'A2'),
    japanese_level = COALESCE(japanese_level, 'N5'),
    korean_level = COALESCE(korean_level, 'TOPIK 1'),
    budget_vnd = COALESCE(budget_vnd, 180000000),
    earliest_departure = COALESCE(earliest_departure, '2026-10')
WHERE id = 'candidate-1';

INSERT OR IGNORE INTO jobs (id, agency_id, title, slug, category, destination_country, destination_city, location_germany, salary_range, requirements, benefits, quantity, deadline, status, created_by, created_at, updated_at) VALUES
('job-japan-caregiver-1', 'agency-1', 'Kaigo caregiver tại Osaka', 'kaigo-caregiver-tai-osaka', 'caregiver', 'japan', 'Osaka', 'Osaka', '160.000JPY - 190.000JPY/tháng', 'Tốt nghiệp THPT, tiếng Nhật N5-N4, phù hợp ứng viên kiên nhẫn chăm sóc người cao tuổi.', 'Ký túc xá giới thiệu, hỗ trợ luyện phỏng vấn tiếng Nhật, lộ trình Tokutei Ginou.', 15, '2026-07-20', 'published', 'user-admin-1', datetime('now'), datetime('now')),
('job-korea-welder-1', 'agency-1', 'Thợ hàn đóng tàu Hàn Quốc', 'tho-han-dong-tau-han-quoc', 'welder', 'korea', 'Busan', 'Busan', '2.100.000KRW - 2.600.000KRW/tháng', 'Có tay nghề hàn cơ bản, sức khỏe tốt, ưu tiên TOPIK 1 hoặc sẵn sàng học tiếng Hàn.', 'Có tăng ca, hỗ trợ ký túc xá, checklist hồ sơ E-7/E-9 theo từng đơn.', 20, '2026-08-10', 'published', 'user-admin-1', datetime('now'), datetime('now')),
('job-taiwan-electronics-1', 'agency-1', 'Kỹ thuật viên điện tử Đài Loan', 'ky-thuat-vien-dien-tu-dai-loan', 'electronic', 'taiwan', 'Taichung', 'Taichung', '28.000NTD - 36.000NTD/tháng', 'Tốt nghiệp THPT/trung cấp, thị lực tốt, ưu tiên kinh nghiệm nhà máy điện tử.', 'Xuất cảnh nhanh, nhà máy ổn định, counselor theo dõi hợp đồng và gia hạn.', 30, '2026-06-30', 'published', 'user-admin-1', datetime('now'), datetime('now')),
('job-middle-east-hospitality-1', 'agency-1', 'Hospitality associate tại Dubai', 'hospitality-associate-tai-dubai', 'hotel', 'middle_east', 'Dubai', 'Dubai', '2.500AED - 3.500AED/tháng + service charge', 'Tiếng Anh giao tiếp A2-B1, ngoại hình gọn gàng, phù hợp ứng viên nhà hàng khách sạn.', 'Bao ăn ở theo hợp đồng, môi trường quốc tế, lộ trình nâng bậc sau 12 tháng.', 18, '2026-09-05', 'published', 'user-admin-1', datetime('now'), datetime('now'));

CREATE INDEX IF NOT EXISTS idx_candidates_target_countries ON candidates(target_countries);
