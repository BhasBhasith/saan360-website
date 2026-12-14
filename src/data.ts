import {
  BarChart3, BriefcaseBusiness, Camera, MessagesSquare, Smartphone,
  UsersRound, Workflow, Megaphone, MessageCircleMore, Gauge,
} from 'lucide-react'

export const verticals = [
  { title: 'HR Solutions', icon: UsersRound, text: 'People operations, workforce planning and employee lifecycle management.' },
  { title: 'ERP Solutions', icon: Workflow, text: 'Integrated operations for inventory, sales, finance and processes.' },
  { title: 'CRM Solutions', icon: BriefcaseBusiness, text: 'Customer data, sales pipeline and relationship management.' },
  { title: 'Digital Marketing & Social Media', icon: Megaphone, text: 'Build visibility, engage audiences and generate measurable growth.' },
  { title: 'WhatsApp Business Solutions', icon: MessageCircleMore, text: 'Conversational commerce and customer support at scale.' },
  { title: 'SMS & RCS Messaging', icon: MessagesSquare, text: 'Reliable transactional and rich interactive customer communication.' },
]

export const products = [
  {
    id: 'business-system',
    name: 'Saan Business System',
    eyebrow: 'ERP + CRM',
    description: 'Complete business management across operations and customer relationships.',
    icon: BriefcaseBusiness,
    accent: '#177c67',
  },
  {
    id: 'connect',
    name: 'Saan Connect',
    eyebrow: 'Connect + Engage',
    description: 'Intelligent communication through WhatsApp, RCS and SMS channels.',
    icon: Smartphone,
    accent: '#d99b32',
  },
  {
    id: 'digital',
    name: 'Saan Digital',
    eyebrow: 'Reach + Grow',
    description: 'Digital marketing, social media and search solutions for growth.',
    icon: Camera,
    accent: '#6d8ca8',
  },
  {
    id: 'people',
    name: 'Saan People',
    eyebrow: 'People + Performance',
    description: 'A complete employee lifecycle and human resource management platform.',
    icon: UsersRound,
    accent: '#8d7653',
  },
]

export const enquiryOptions = [
  'Saan Business System – ERP',
  'Saan Business System – CRM',
  'Saan Connect – WhatsApp',
  'Saan Connect – RCS',
  'Saan Connect – SMS',
  'Saan Digital – Social Media Management',
  'Saan Digital – Google Business Profile',
  'Saan Digital – SEO',
  'Saan Digital – Meta Ads',
  'Saan People – HRIS',
  'Saan People – HRMS',
  'Saan People – HCM',
  'Business Intelligence & Analytics',
  'General Enquiry',
]

export const solutionSections = [
  {
    name: 'Saan Business System',
    tag: 'ERP + CRM',
    description: 'An integrated business management platform designed to simplify business operations, manage customer relationships and improve organizational efficiency.',
    accent: '#177c67',
    icon: BriefcaseBusiness,
    groups: [
      { title: 'ERP – Enterprise Resource Planning', items: ['Centralized business operations', 'Inventory and stock management', 'Sales and purchase management', 'Financial and operational tracking', 'Business process management', 'Reports and dashboards'] },
      { title: 'CRM – Customer Relationship Management', items: ['Customer information management', 'Lead management', 'Sales pipeline tracking', 'Customer interaction history', 'Follow-up management', 'Customer relationship improvement'] },
    ],
  },
  {
    name: 'Saan Connect',
    tag: 'WhatsApp + RCS + SMS',
    description: 'A unified business communication solution that helps businesses connect with customers through modern messaging channels.',
    accent: '#d99b32',
    icon: MessagesSquare,
    groups: [
      { title: 'WhatsApp Business Solutions', items: ['WhatsApp Business communication', 'Automated notifications', 'Customer engagement', 'Business messaging', 'Customer support communication'] },
      { title: 'RCS Messaging', items: ['Rich business messaging', 'Interactive customer communication', 'Rich media messages', 'Enhanced customer engagement'] },
      { title: 'SMS Solutions', items: ['Transactional SMS', 'Promotional messaging', 'OTP messaging', 'Business notifications', 'Bulk SMS communication'] },
    ],
  },
  {
    name: 'Saan Digital',
    tag: 'Social + Search + Advertising',
    description: 'Helping businesses build a strong digital presence, attract customers and grow their brand through effective digital marketing solutions.',
    accent: '#6689a6',
    icon: Camera,
    groups: [
      { title: 'Instagram & Facebook Management', items: ['Social media account management', 'Content creation', 'Post and campaign management', 'Audience engagement', 'Social media growth'] },
      { title: 'Google My Business', items: ['Google Business Profile management', 'Business listing optimization', 'Local visibility improvement', 'Review and reputation management'] },
      { title: 'SEO – Search Engine Optimization', items: ['Website SEO optimization', 'Keyword research', 'On-page SEO', 'Technical SEO', 'Search visibility improvement'] },
      { title: 'Meta Ads', items: ['Facebook advertising', 'Instagram advertising', 'Audience targeting', 'Lead generation campaigns', 'Campaign performance optimization'] },
    ],
  },
  {
    name: 'Saan People',
    tag: 'HRIS + HRMS + HCM',
    description: 'A comprehensive people management solution designed to manage the entire employee lifecycle, from employee information to workforce operations and talent development.',
    accent: '#8d7653',
    icon: UsersRound,
    groups: [
      { title: 'HRIS – Human Resource Information System', items: ['Employee information management', 'Employee records', 'Core HR administration', 'Employee data management'] },
      { title: 'HRMS – Human Resource Management System', items: ['Attendance management', 'Leave management', 'Payroll and operations', 'HR workflows', 'Employee self-service'] },
      { title: 'HCM – Human Capital Management', items: ['Talent management', 'Performance management', 'Employee development', 'Workforce planning', 'Strategic HR management'] },
    ],
  },
]
