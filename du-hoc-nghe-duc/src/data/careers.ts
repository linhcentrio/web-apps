// Career data used across site + AI features
export interface CareerField {
  id: string
  name: string
  icon: string
  salary: string
  duration: string
  requirement: string
  description: string
  color: string
  image: string
}

export const careerFields: CareerField[] = [
  {
    id: 'nursing',
    name: 'Điều dưỡng',
    icon: '🏥',
    salary: '1.100-1.200 EUR/tháng',
    duration: '3 năm',
    requirement: 'THPT, sức khỏe tốt',
    description: 'Chăm sóc sức khỏe, nhu cầu cực cao tại Đức',
    color: 'from-blue-500 to-green-500',
    image: '/static/images/nursing.jpg'
  },
  {
    id: 'hotel',
    name: 'Nhà hàng - Khách sạn',
    icon: '🏨',
    salary: '900-1.000 EUR/tháng',
    duration: '3 năm',
    requirement: 'THPT, giao tiếp tốt',
    description: 'Làm việc tại khách sạn 4-5 sao, môi trường quốc tế',
    color: 'from-purple-500 to-pink-500',
    image: '/static/images/hotel.jpg'
  },
  {
    id: 'mechanic',
    name: 'Cơ khí',
    icon: '⚙️',
    salary: '1.000-1.100 EUR/tháng',
    duration: '3.5 năm',
    requirement: 'THPT, yêu thích kỹ thuật',
    description: 'Vận hành máy móc công nghiệp hiện đại',
    color: 'from-gray-600 to-blue-600',
    image: '/static/images/mechanic.jpg'
  },
  {
    id: 'electronic',
    name: 'Điện - Điện tử',
    icon: '⚡',
    salary: '1.000-1.100 EUR/tháng',
    duration: '3.5 năm',
    requirement: 'THPT, tư duy logic',
    description: 'Ngành công nghiệp mũi nhọn, nhu cầu ổn định',
    color: 'from-yellow-500 to-orange-500',
    image: '/static/images/electronic.jpg'
  },
  {
    id: 'food',
    name: 'Đầu bếp',
    icon: '👨‍🍳',
    salary: '900-1.050 EUR/tháng',
    duration: '3 năm',
    requirement: 'THPT, yêu thích ẩm thực',
    description: 'Đầu bếp chuyên nghiệp tại Đức',
    color: 'from-red-500 to-orange-500',
    image: '/static/images/food.jpg'
  },
  {
    id: 'construction',
    name: 'Xây dựng',
    icon: '🏗️',
    salary: '950-1.100 EUR/tháng',
    duration: '3 năm',
    requirement: 'THPT, sức khỏe tốt',
    description: 'Thợ xây dựng tay nghề cao',
    color: 'from-amber-500 to-yellow-500',
    image: '/static/images/construction.jpg'
  }
]

export const careerProfiles = careerFields.map((c) => ({
  id: c.id,
  name: c.name,
  icon: c.icon,
  salary: c.salary,
  duration: c.duration,
  requirement: c.requirement,
  description: c.description,
  image: c.image,
  color: c.color
}))
