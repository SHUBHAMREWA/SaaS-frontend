# School & Academic Management Platform - Product Requirements Document

**Date Created:** February 8, 2025  
**Last Updated:** February 8, 2025

---

## 1. Original Problem Statement

Design a modern, professional SaaS website homepage for a School and Academic Management Platform. The website should feel trustworthy, clean, and education-focused, suitable for schools, tuition centers, and academies.

### User Choices & Inputs
- **Authentication:** Frontend-only with mock login (backend to be added later)
- **Payment:** Mock subscription flow
- **Images:** AI-selected educational images
- **Scope:** Marketing homepage with mock data
- **Focus:** Marketing homepage only (no admin dashboard yet)

---

## 2. System Architecture

### Technology Stack
- **Frontend:** React 19, React Router, TailwindCSS, Shadcn UI
- **Backend:** FastAPI, Python (to be implemented)
- **Database:** MongoDB (to be implemented)
- **Design System:** Green-ai (clean professional education theme)

### Design Guidelines Applied
- White backgrounds with green accents (#8FEC78, #81DD67)
- System fonts for performance
- Pill/capsule buttons (border-radius: 9999px)
- Gradient hero section only
- Responsive mobile-first design
- Clean minimal professional aesthetic

---

## 3. User Personas

### Primary Users
1. **School Administrators** - Manage K-12 schools with student records, attendance, grades
2. **Tuition Center Owners** - Run tuition centers with batch management and scheduling
3. **Academy Owners** - Manage coaching classes and competitive exam preparations

### Secondary Users
4. **Platform Admins** - Manage the SaaS platform itself
5. **Teachers/Staff** - (Future: will use the system for daily operations)
6. **Students/Parents** - (Future: will access portals for information)

---

## 4. What's Been Implemented (February 8, 2025)

### ✅ Completed Features

#### Frontend Components (with Mock Data)
- **Header Component** - Fixed navigation with logo, nav links, login buttons, mobile menu
- **Hero Section** - Large heading, stats, CTAs, dashboard mockup image
- **Services Section** - 3 service cards (School/Tuition/Academy Management)
- **Features Section** - 6 feature cards with icons and descriptions
- **Pricing Section** - 3 pricing tiers (Free, Professional, Enterprise)
- **Footer** - Company info, quick links, contact details, social media
- **Login Page** - School login form with demo credentials
- **Admin Login Page** - Admin login form with demo credentials
- **Register Page** - Multi-field registration form

#### Design System
- Complete CSS implementation of Green-ai guidelines
- Responsive layouts (mobile, tablet, desktop)
- Button styles (primary, secondary, nav-link)
- Typography system (heading-1, heading-2, body-large, etc.)
- Card components with hover effects
- Hero gradient background

#### Mock Data Structure (`/app/frontend/src/data/mock.js`)
- Services data (3 types)
- Features data (6 features)
- Pricing plans (3 tiers)
- Login users (school & admin)
- Stats (500+ schools, 50,000+ students, etc.)

#### Routing
- `/` - Homepage
- `/login` - School login
- `/admin-login` - Admin login
- `/register` - Registration

---

## 5. Core Requirements (Static)

### Functional Requirements
- Landing page showcasing platform capabilities
- Clear service differentiation (School vs Tuition vs Academy)
- Transparent pricing display
- Login/Registration flows
- Responsive design across all devices

### Non-Functional Requirements
- Clean, trustworthy design aesthetic
- Fast load times (system fonts, optimized images)
- Accessibility compliance
- SEO-friendly structure

---

## 6. Prioritized Backlog

### P0 (Critical - Next Phase)
1. **Backend Development**
   - User authentication system (JWT-based)
   - Database models (User, Institution, Subscription)
   - Registration API endpoint
   - Login API endpoints (school & admin)
   - Session management

2. **Frontend-Backend Integration**
   - Replace mock login with real authentication
   - Connect registration form to backend
   - Store user sessions
   - Protected routes

### P1 (High Priority)
3. **Admin Dashboard**
   - Dashboard layout and navigation
   - Institution management interface
   - User management (view, edit, delete)
   - Subscription management
   - Analytics overview

4. **School Dashboard**
   - School admin dashboard
   - Student management (CRUD)
   - Staff management (CRUD)
   - Attendance tracking interface
   - Fee management interface

### P2 (Medium Priority)
5. **Advanced Features**
   - Role-based access control (RBAC)
   - Email notifications
   - Report generation
   - Data export functionality
   - Parent portal access

6. **Payment Integration**
   - Stripe integration for subscriptions
   - Payment processing
   - Subscription upgrades/downgrades
   - Invoice generation

### P3 (Nice to Have)
7. **Enhanced Features**
   - SMS notifications
   - Mobile app
   - API for third-party integrations
   - Advanced analytics and reporting
   - Multi-language support

---

## 7. API Contracts (To Be Implemented)

### Authentication APIs
```
POST /api/auth/register
- Body: { institutionName, institutionType, email, phone, password }
- Response: { user, token }

POST /api/auth/login
- Body: { email, password }
- Response: { user, token, role }

POST /api/auth/admin-login
- Body: { email, password }
- Response: { admin, token }

GET /api/auth/me
- Headers: Authorization: Bearer {token}
- Response: { user }
```

### Institution APIs (Future)
```
GET /api/institutions
POST /api/institutions
PUT /api/institutions/:id
DELETE /api/institutions/:id
```

### Student APIs (Future)
```
GET /api/students
POST /api/students
PUT /api/students/:id
DELETE /api/students/:id
```

---

## 8. Next Action Items

1. **Get user confirmation** to proceed with backend development
2. **Backend Phase 1:**
   - Set up MongoDB models for User and Institution
   - Implement authentication endpoints
   - Implement password hashing (bcrypt)
   - JWT token generation and validation
3. **Frontend Integration:**
   - Remove mock.js authentication
   - Connect login/register forms to backend
   - Implement token storage and management
   - Add protected routes
4. **Testing:**
   - Test all authentication flows
   - Verify form validations
   - Test responsive design on mobile
   - Check browser compatibility

---

## 9. Known Limitations (Current Phase)

- All login functionality is MOCKED (frontend-only)
- No real data persistence
- No actual subscription processing
- No email functionality
- No admin dashboard interface
- No school management features yet

---

## 10. Success Metrics (To Be Tracked)

- User registration conversion rate
- Login success rate
- Page load performance
- Mobile vs desktop usage
- Bounce rate on pricing page
- Time spent on homepage

---

**End of PRD Document**
