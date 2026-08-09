export type MarketId = 'germany' | 'japan' | 'korea' | 'taiwan' | 'canada' | 'usa' | 'australia'

export type PathwayId = 'study' | 'vocational-study' | 'labor-export' | 'skilled-work' | 'settlement'

export interface MobilityMarket {
  id: MarketId
  slug: string
  name: string
  shortName: string
  flag: string
  region: string
  languages: string[]
  currency: string
  summary: string
  bestFor: string[]
  pathways: PathwayId[]
  costRange: string
  timeline: string
  settlement: string
  accent: string
}

export interface MobilityPathway {
  id: PathwayId
  slug: string
  name: string
  shortName: string
  icon: string
  summary: string
  suitableFor: string[]
  markets: MarketId[]
  costRange: string
  timeline: string
  accent: string
}

export const mobilityMarkets: MobilityMarket[] = [
  {
    id: 'germany',
    slug: 'duc',
    name: 'Đức',
    shortName: 'Đức',
    flag: 'DE',
    region: 'Châu Âu',
    languages: ['Tiếng Đức'],
    currency: 'EUR',
    summary: 'Mạnh về du học nghề, điều dưỡng, kỹ thuật và lộ trình định cư sau học/làm.',
    bestFor: ['THPT muốn học nghề có lương', 'Điều dưỡng', 'Cơ khí - điện', 'Định cư châu Âu'],
    pathways: ['vocational-study', 'skilled-work', 'study', 'settlement'],
    costRange: '150-300 triệu VNĐ',
    timeline: '10-15 tháng',
    settlement: 'Tốt nếu học/làm đúng ngành và đạt ngôn ngữ',
    accent: 'from-blue-600 to-cyan-500'
  },
  {
    id: 'japan',
    slug: 'nhat-ban',
    name: 'Nhật Bản',
    shortName: 'Nhật',
    flag: 'JP',
    region: 'Đông Á',
    languages: ['Tiếng Nhật'],
    currency: 'JPY',
    summary: 'Phù hợp du học tiếng, thực tập sinh, Tokutei Ginou, kaigo và kỹ sư.',
    bestFor: ['Đi nhanh', 'Kaigo/chăm sóc', 'Nhà máy', 'Kỹ sư'],
    pathways: ['study', 'labor-export', 'skilled-work'],
    costRange: '80-250 triệu VNĐ',
    timeline: '4-12 tháng',
    settlement: 'Có lộ trình dài hạn nhưng phụ thuộc visa và tiếng Nhật',
    accent: 'from-rose-600 to-red-500'
  },
  {
    id: 'korea',
    slug: 'han-quoc',
    name: 'Hàn Quốc',
    shortName: 'Hàn',
    flag: 'KR',
    region: 'Đông Á',
    languages: ['Tiếng Hàn'],
    currency: 'KRW',
    summary: 'Nổi bật với du học tiếng/đại học, EPS, E-7 tay nghề và nhóm ngành công nghiệp.',
    bestFor: ['Du học tiếng', 'EPS', 'Hàn - cơ khí', 'Đóng tàu'],
    pathways: ['study', 'labor-export', 'skilled-work'],
    costRange: '100-300 triệu VNĐ',
    timeline: '6-14 tháng',
    settlement: 'Trung bình, cần kế hoạch chuyển đổi visa rõ',
    accent: 'from-indigo-600 to-sky-500'
  },
  {
    id: 'taiwan',
    slug: 'dai-loan',
    name: 'Đài Loan',
    shortName: 'Đài Loan',
    flag: 'TW',
    region: 'Đông Á',
    languages: ['Tiếng Trung'],
    currency: 'TWD',
    summary: 'Chi phí dễ tiếp cận cho du học vừa học vừa làm và xuất khẩu lao động nhà máy.',
    bestFor: ['Ngân sách vừa', 'Nhà máy', 'Vừa học vừa làm', 'Đi nhanh'],
    pathways: ['study', 'labor-export'],
    costRange: '60-180 triệu VNĐ',
    timeline: '3-9 tháng',
    settlement: 'Hạn chế hơn Canada/Đức, phù hợp tích lũy tài chính',
    accent: 'from-emerald-600 to-teal-500'
  },
  {
    id: 'canada',
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: 'CA',
    region: 'Bắc Mỹ',
    languages: ['Tiếng Anh', 'Tiếng Pháp'],
    currency: 'CAD',
    summary: 'Mạnh về du học college/university, co-op, post-graduation work permit và định cư.',
    bestFor: ['Du học định cư', 'College', 'Co-op', 'Gia đình đi cùng'],
    pathways: ['study', 'skilled-work', 'settlement'],
    costRange: '450 triệu - 1.2 tỷ VNĐ',
    timeline: '6-18 tháng',
    settlement: 'Rất tốt nếu chọn ngành/tỉnh bang đúng',
    accent: 'from-red-600 to-orange-500'
  },
  {
    id: 'usa',
    slug: 'my',
    name: 'Mỹ',
    shortName: 'Mỹ',
    flag: 'US',
    region: 'Bắc Mỹ',
    languages: ['Tiếng Anh'],
    currency: 'USD',
    summary: 'Phù hợp du học phổ thông, college, university và nhóm hồ sơ học thuật/tài chính tốt.',
    bestFor: ['Du học học thuật', 'STEM', 'Học bổng', 'Trường top'],
    pathways: ['study'],
    costRange: '600 triệu - 1.8 tỷ VNĐ/năm',
    timeline: '6-18 tháng',
    settlement: 'Cạnh tranh cao, cần chiến lược học tập và nghề nghiệp dài hạn',
    accent: 'from-slate-700 to-blue-600'
  },
  {
    id: 'australia',
    slug: 'uc',
    name: 'Úc',
    shortName: 'Úc',
    flag: 'AU',
    region: 'Châu Đại Dương',
    languages: ['Tiếng Anh'],
    currency: 'AUD',
    summary: 'Mạnh về du học nghề, đại học, post-study work và định cư tay nghề theo ngành thiếu hụt.',
    bestFor: ['Du học nghề', 'Đại học', 'Tay nghề', 'Định cư'],
    pathways: ['study', 'vocational-study', 'skilled-work', 'settlement'],
    costRange: '500 triệu - 1.4 tỷ VNĐ',
    timeline: '6-18 tháng',
    settlement: 'Tốt với ngành ưu tiên và điểm di trú phù hợp',
    accent: 'from-cyan-600 to-blue-500'
  }
]

export const mobilityPathways: MobilityPathway[] = [
  {
    id: 'study',
    slug: 'du-hoc',
    name: 'Du học',
    shortName: 'Du học',
    icon: 'book-open',
    summary: 'Lộ trình học ngôn ngữ, college, đại học hoặc sau đại học với kế hoạch nghề nghiệp rõ ràng.',
    suitableFor: ['Học sinh THPT', 'Sinh viên', 'Người muốn nâng bằng cấp', 'Gia đình ưu tiên giáo dục'],
    markets: ['canada', 'usa', 'australia', 'germany', 'japan', 'korea', 'taiwan'],
    costRange: '100 triệu - 1.8 tỷ VNĐ',
    timeline: '6-18 tháng',
    accent: 'from-blue-600 to-indigo-500'
  },
  {
    id: 'vocational-study',
    slug: 'du-hoc-nghe',
    name: 'Du học nghề',
    shortName: 'Du học nghề',
    icon: 'graduation-cap',
    summary: 'Học nghề gắn với thực hành, phù hợp người muốn đi theo ngành cụ thể và có thu nhập sớm.',
    suitableFor: ['Tốt nghiệp THPT', 'Muốn học thực hành', 'Ngân sách vừa', 'Mục tiêu định cư tay nghề'],
    markets: ['germany', 'australia'],
    costRange: '150-600 triệu VNĐ',
    timeline: '8-15 tháng',
    accent: 'from-emerald-600 to-teal-500'
  },
  {
    id: 'labor-export',
    slug: 'xuat-khau-lao-dong',
    name: 'Xuất khẩu lao động',
    shortName: 'XKLĐ',
    icon: 'briefcase',
    summary: 'Đi làm theo hợp đồng tại nước ngoài, ưu tiên thu nhập, thời gian xử lý nhanh và chi phí kiểm soát.',
    suitableFor: ['Lao động phổ thông', 'Người muốn tích lũy tài chính', 'Có sức khỏe tốt', 'Sẵn sàng học ngoại ngữ cơ bản'],
    markets: ['japan', 'korea', 'taiwan'],
    costRange: '60-220 triệu VNĐ',
    timeline: '3-12 tháng',
    accent: 'from-orange-600 to-amber-500'
  },
  {
    id: 'skilled-work',
    slug: 'viec-lam-tay-nghe',
    name: 'Việc làm tay nghề',
    shortName: 'Tay nghề',
    icon: 'screwdriver-wrench',
    summary: 'Cho ứng viên có bằng cấp, kinh nghiệm hoặc kỹ năng nghề muốn đi làm theo employer/job offer.',
    suitableFor: ['Kỹ sư', 'Kỹ thuật viên', 'Điều dưỡng', 'Thợ lành nghề', 'Ứng viên có kinh nghiệm'],
    markets: ['germany', 'japan', 'korea', 'canada', 'australia'],
    costRange: '100-600 triệu VNĐ',
    timeline: '6-18 tháng',
    accent: 'from-cyan-600 to-blue-500'
  },
  {
    id: 'settlement',
    slug: 'dinh-cu',
    name: 'Định cư',
    shortName: 'Định cư',
    icon: 'house-flag',
    summary: 'Lộ trình dài hạn qua du học, tay nghề, employer-sponsored hoặc chương trình tỉnh bang/quốc gia.',
    suitableFor: ['Gia đình', 'Ứng viên tài chính tốt', 'Người có tay nghề', 'Người muốn kế hoạch 3-5 năm'],
    markets: ['canada', 'australia', 'germany'],
    costRange: '300 triệu - 2 tỷ VNĐ+',
    timeline: '12-36 tháng',
    accent: 'from-violet-600 to-fuchsia-500'
  }
]

export const marketBySlug = (slug: string) => mobilityMarkets.find((market) => market.slug === slug || market.id === slug)
export const pathwayBySlug = (slug: string) => mobilityPathways.find((pathway) => pathway.slug === slug || pathway.id === slug)
