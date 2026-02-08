// Mock data for School & Academic Management Platform

export const mockServices = [
  {
    id: 1,
    title: "School Management",
    description: "Complete solution for managing K-12 schools with student records, attendance, grades, and parent communication.",
    icon: "school"
  },
  {
    id: 2,
    title: "Tuition Management",
    description: "Streamline your tuition center operations with batch management, scheduling, and fee tracking.",
    icon: "bookOpen"
  },
  {
    id: 3,
    title: "Academy & Coaching",
    description: "Manage coaching classes, competitive exam preparations, and professional training programs efficiently.",
    icon: "graduationCap"
  }
];

export const mockFeatures = [
  {
    id: 1,
    title: "Student & Staff Management",
    description: "Centralized database for managing student enrollments, staff profiles, and contact information.",
    icon: "users"
  },
  {
    id: 2,
    title: "Attendance & Fee Tracking",
    description: "Real-time attendance monitoring and automated fee collection with payment reminders.",
    icon: "checkCircle"
  },
  {
    id: 3,
    title: "Role-Based Access Control",
    description: "Secure access levels for admins, teachers, students, and parents with customizable permissions.",
    icon: "shield"
  },
  {
    id: 4,
    title: "Academic Performance",
    description: "Track grades, generate report cards, and analyze student performance with detailed analytics.",
    icon: "barChart"
  },
  {
    id: 5,
    title: "Communication Hub",
    description: "Send announcements, notifications, and updates to students, parents, and staff instantly.",
    icon: "messageSquare"
  },
  {
    id: 6,
    title: "Timetable & Scheduling",
    description: "Create and manage class schedules, exam timetables, and resource allocation effortlessly.",
    icon: "calendar"
  }
];

export const mockPricingPlans = [
  {
    id: 1,
    name: "Free Plan",
    price: "0",
    period: "forever",
    description: "Perfect for small tuition centers getting started",
    features: [
      "Up to 50 students",
      "Basic attendance tracking",
      "Fee management",
      "Email support",
      "1 admin user"
    ],
    cta: "Get Started Free",
    popular: false
  },
  {
    id: 2,
    name: "Professional",
    price: "49",
    period: "month",
    description: "Ideal for growing schools and academies",
    features: [
      "Up to 500 students",
      "Advanced attendance & fees",
      "Grade & report cards",
      "Parent portal access",
      "5 admin users",
      "Priority support",
      "Custom branding"
    ],
    cta: "Start Free Trial",
    popular: true
  },
  {
    id: 3,
    name: "Enterprise",
    price: "149",
    period: "month",
    description: "Complete solution for large institutions",
    features: [
      "Unlimited students",
      "All Professional features",
      "Multi-branch support",
      "API access",
      "Unlimited admin users",
      "24/7 dedicated support",
      "Custom integrations",
      "Advanced analytics"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

export const mockLoginUsers = {
  school: {
    email: "demo@school.com",
    password: "demo123",
    role: "school"
  },
  admin: {
    email: "admin@platform.com",
    password: "admin123",
    role: "admin"
  }
};

export const mockStats = [
  { label: "Active Schools", value: "500+" },
  { label: "Students Managed", value: "50,000+" },
  { label: "Teachers", value: "5,000+" },
  { label: "Uptime", value: "99.9%" }
];
