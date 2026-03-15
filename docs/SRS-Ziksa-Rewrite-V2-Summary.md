# Ziksa Rewrite V2 - Software Requirements Specification Summary

## 1. Overview

Ziksa is an AI-powered learning delivery platform that enables organisations, instructors, and learners to create, deliver, manage, and optimise courses at scale.

**Core Capabilities:**
- Centralised dashboard showing learner volume, course volume, and performance (including pass ratios)
- AI Course Builder using natural language prompts to generate structured, editable courses
- Rich course catalogue with search, filter, and AI-based recommendations
- Structured lesson delivery: video, text, resources, quizzes, assignments, projects, and live sessions
- Assessments, certifications, and skills mapping
- Personalised learner dashboards and recommendations
- Instructor and organisation analytics, including engagement, revenue (if paid), and performance

## 2. Key Stakeholders

- **Super Admin**: Has full control of all tenants, configurations, AI settings, and system-level maintenance
- **Organisation Admin (Org Admin)**: Manages organisation-specific users, enrollments, cohorts, and branding. Oversees internal analytics and reporting
- **Instructor / Content Creator**: Creates and manages courses and assessments manually or via AI. Engages learners through updates and feedback
- **Student / Learner**: Enrolls in and completes courses. Interacts with content, assessments, and AI tutor
- **Support & Moderation Team**: Handles user issues, monitors flagged content, manages communication, and ensures content policy compliance
- **Compliance / Legal Team**: Oversees privacy, data protection, and AI governance to ensure adherence to relevant regulations (GDPR, etc.)

## 3. Major Features

### A. Onboarding System

#### Learner Onboarding (4 Steps)

1. **Step 1: Choose your learning energy** (Single-select)
   - ✨ The Explorer
   - 🎯 The Focused One
   - 💡 The Builder
   - 🔥 The Accelerator
   - 🌈 The Creative Spirit

2. **Step 2: Choose your current strength mode** (Multi-select)
   - 🧠 The Thinker
   - 🛠️ The Maker
   - 🗣️ The Communicator
   - 🎨 The Creator
   - 📚 The Learner

3. **Step 3: Choose your growth direction** (Multi-select)
   - ☁️ The Futurist
   - 📊 The Analyst
   - 🎨 The Designer
   - 🛡️ The Protector
   - 💼 The Leader
   - 🎤 The Communicator
   - 🎯 The Performance Improver
   - 🧩 The Multi-Skilled

4. **Step 4: Choose your learning pace & style** (Single-select)
   - 🌱 The Slow & Steady
   - 🎵 The Balanced Flow
   - ⚡ The High-Energy Mode
   - 🔥 The Deep Diver

**Result:** 12 Learner Archetypes using weighted scoring:
- Step 1 (Energy): 40% influence
- Step 2 (Strengths): 25% influence
- Step 3 (Direction): 25% influence
- Step 4 (Pace): 10% influence

**The 12 Learner Archetypes:**
1. The Explorer
2. The Achiever
3. The Builder
4. The Accelerator
5. The Creative Spirit
6. The Thinker
7. The Maker
8. The Communicator
9. The Visionary
10. The Analytical Strategist
11. The Emerging Leader
12. The Pathfinder

#### Instructor Onboarding (4 Steps)

1. **Step 1: Choose your teaching intent** (Single-select)
   - 🎓 The Mentor
   - 🧱 The Builder
   - 🔬 The Specialist
   - 🚀 The Accelerator
   - 🎨 The Creative Educator

2. **Step 2: Choose your teaching strengths** (Multi-select)
   - Structuring content clearly
   - Explaining complex ideas simply
   - Designing hands-on exercises
   - Storytelling & examples
   - Giving feedback & assessments

3. **Step 3: Choose your content focus** (Multi-select)
   - ☁️ Future & Emerging Skills
   - 📊 Data, Analysis & Decision-Making
   - 🎨 Design, Creativity & Expression
   - 🛡️ Security, Risk & Trust
   - 💼 Leadership, Management & Influence
   - 🎤 Communication & Collaboration
   - 🎯 Performance, Productivity & Growth
   - 🧩 Cross-Functional & Multi-Skilled Learning

4. **Step 4: Choose your creation rhythm** (Single-select)
   - 🧩 Iterative
   - 🏗 Structured
   - ⚡ Fast drafts
   - 🔍 Detail-first

**Result:** 8 Teaching Archetypes using weighted scoring:
- Step 1 (Intent): 40% influence
- Step 2 (Strengths): 25% influence
- Step 3 (Content Focus): 25% influence
- Step 4 (Creation Rhythm): 10% influence

**The 8 Teaching Archetypes:**
1. The Mentor
2. The Builder
3. The Specialist
4. The Accelerator
5. The Creative Educator
6. The Architect
7. The Assessor
8. The Pathfinder

### B. Dashboards

#### Learner Dashboard

**Components:**
- Lightweight personalised greeting at the top with archetype-based motivational statement
- Concise archetype summary (mini-profile card)
- Learning statistics (assigned, enrolled, in progress, completed, expired)
- Last course tile for rapid resumption
- Progress bar (overall learning completion %)
- Weekly energy level (based on pace)
- Three recommendation lanes:
  - Courses based on archetype
  - Courses based on strengths
  - Courses based on growth directions
- Onboarding steps (first-time login guidance)

**Status Summary:**
- **Assigned**: Courses pushed by organisation (mandatory/recommended)
- **Enrolled**: Courses learner actively chose
- **In Progress**: Currently active courses
- **Completed**: Successfully finished courses
- **Expired**: No longer active courses

#### Instructor Dashboard

**Components:**
- Personalised greeting with teaching archetype-based motivational statement
- Teaching archetype summary
- Teaching statistics (draft, published, active, archived courses)
- Three recommendation/insight lanes:
  - Content ideas aligned to teaching archetype
  - Improvements based on teaching strengths
  - Growth opportunities based on content focus
- Onboarding steps (first-time login guidance)

**Status Summary:**
- **Draft**: Courses being created/edited
- **Published**: Courses available to learners
- **Inactive**: No learner activity in last 14 days
- **Archived**: Intentionally retired courses

#### Admin Dashboard

**Components:**
- **System Health KPIs:**
  - Total Learners
  - Total Courses
  - Assigned vs Enrolled (with graph)

- **Engagement & Performance Metrics:**
  - Average completion rate
  - Average time to completion
  - Engagement trend (up/down chart)
  - Drop-off percentage

- **Top Performing Courses:**
  - Completion rate
  - Engagement score
  - Enrollment count

- **Risks & Alert Insights (AI-generated):**
  - Courses with high drop-off rates
  - At-risk learners (aggregated counts by risk level)
  - Content quality warnings (outdated content, engagement decline, high drop-off spikes)

**Filtering:** By organisation, department, and date range

### C. Course Management

#### Course Summary Page

**Sections:**
1. **Course Header (Hero)**
   - Course title, banner image, intro video/image
   - Instructor name and profile
   - Course description
   - Category and tags
   - Level badge
   - Learning pathway badge (if applicable)
   - Number of lessons
   - Rating and reviews count
   - Certification availability
   - Course duration
   - Number of enrolled learners
   - Assigned/Enrolled badge
   - Course materials icons
   - Suitable archetypes
   - Primary action button (Enrol/Start Course/Continue/View Certification/Completed)

2. **Course Info**
   - What you'll learn (bullet list)
   - By the end of the course, you'll be able to (bullet list)
   - Skills you'll gain (tags)
   - Useful for roles like (tags)

3. **Course Structure & Content Preview**
   - Number of modules and lessons
   - Course duration
   - Collapsible sidebar with module/lesson structure
   - Module descriptions
   - Lesson completion indicators
   - Locked/unlocked status

4. **Instructor Section**
   - Instructor name, profile image, title
   - Short bio (2-3 lines max)
   - Clickable to view full instructor profile

5. **Assessment Section**
   - Assessment types (Quiz, Assignment, Reflection)
   - Total assessments count
   - Grading method (Auto-graded, Instructor-reviewed, Mixed)
   - Pass criteria (e.g., "70% overall score required")
   - Attempts allowed
   - Mandatory indicator

6. **Certification Section** (if enabled)
   - Certificate availability (Yes/No)
   - Issued by (Ziksa/Organisation Name)
   - Certificate validity/expiry
   - Downloadable badge

7. **Recommendations**
   - Contextual course recommendations
   - Based on current course and learner profile

8. **Learning Pathways (Roadmap)**
   - Learning path labels (if course belongs to path)
   - Path description tooltip
   - Progress indicator (if learner enrolled in path)

9. **Reviews**
   - Review summary (total count, average rating, rating breakdown)
   - Review list (read-only for not enrolled/not started learners)
   - Add review form (enabled for in-progress learners)
   - One review per course per learner (editable)
   - Rating mandatory, text optional (max 500 characters)
   - Anonymous toggle option

**Business Rules:**
- Course structure: Course → Module → Lesson
- All modules/lessons locked until enrolled/assigned
- Assigned courses visually distinct from enrolled courses
- Primary button label changes based on learner state
- Reviews only allowed when course status = In Progress

### D. Setup & Administration

#### Roles & Permissions

**System-defined Roles:**
- Super Admin
- Org Admin
- Instructor
- Learner

**Features:**
- Create custom roles with permission matrix
- Assign permissions: View/Add/Edit/Delete for Setup, User Management, Course Management, Analytics, AI Tools
- System-defined roles have default permissions (cannot be changed)
- User-defined roles can be edited and deleted

#### Manage Users

**1. Admin & Other Setup**
- Create users for Super Admin, Org Admin, and Other roles
- User fields: Name, Email, Phone (optional), Organisation, Role, Status
- Temporary password and force password reset options
- Invite expiry settings
- Send/Resend invite functionality

**2. Learner Setup**
- Create learners with: Name, Email, Organisation, Cohort/Department, Status
- Bulk upload via CSV
- Auto-send welcome email with onboarding invitation
- Edit/Delete disabled if pushed through 3rd party integration

**3. Instructor Setup**
- Create instructors with: Name, Email, Bio, Areas of Expertise, Instructor Level, Languages
- Bulk upload via CSV
- Auto-send welcome email with onboarding invitation
- View instructor's courses

#### Course Configuration

**1. Course Categories**
- 10 pre-defined primary categories:
  1. Technology
  2. Business & Leadership
  3. Design & Creativity
  4. Communication & Collaboration
  5. Personal Development
  6. Sales & Marketing
  7. Finance & Accounting
  8. Compliance & Safety
  9. Healthcare & Wellness
  10. Operations & Process
- Add sub-categories
- Category icon, name, description
- Active/Inactive status

**2. Course Tags**
- Manage skills and subtopics
- Tag name and status
- Can be added separately or during course creation

#### Analytics & Risk Thresholds

- Drop-off threshold (percentage)
- Engagement decline threshold (percentage)
- At-risk score boundary

#### System Defaults

- Default timezone
- Date format
- Default language

### E. Notification Engine

#### Principles

1. **Action over activity**: Notify only when something meaningful needs attention
2. **Role-aware relevance**: Same event may notify different roles differently
3. **Explainable & non-punitive**: Especially for AI-generated alerts

#### Notification Priority Levels

- **Critical**: Blocks progress or compliance (persistent, cannot be dismissed)
- **High**: Time-sensitive action needed (highlighted, reminder escalation)
- **Medium**: Useful but non-urgent (standard visibility)
- **Low**: Optional awareness (passive, non-intrusive)

#### Notification Types

- **Action Required**: Requires human action (Critical, High priority)
- **Informational**: Awareness/progress (High, Medium priority)
- **Reminder**: Time-based nudge (Medium, Low priority)
- **Insight (AI-Generated)**: Pattern-based guidance (Medium, Low priority)
- **Recommendation**: Encourage next action (Low priority)

#### Delivery Channels

- In-App Notification (default, always on)
- Dashboard Widget (persistent until resolved)
- Email (system-defined templates, configurable)
- Push (future)

#### Role-Specific Notifications

**Learner Notifications:**
- **Action Required**: Assessment pending, instructor feedback available, course expiry approaching
- **Informational**: Course assigned, course completed, milestone reached, certificate issued
- **Reminders**: Pace-based reminders (frequency varies by pace selection)
- **Insights**: Engagement dip, strength reinforcement
- **Recommendations**: Course recommendations based on completion history

**Instructor Notifications:**
- **Action Required**: Open-ended assessment submitted (needs grading)
- **Informational**: Learner completed course, course published successfully
- **Reminders**: Draft courses, new content ideas generated, inactivity alerts
- **Insights**: Drop-off detected, assessment difficulty issues

**Admin Notifications:**
- **Action Required**: Course quality risk, compliance risk
- **Informational**: New instructor onboarded, courses published
- **Insights**: Engagement trend, at-risk learners (aggregated), content quality warnings

## 4. Technical Architecture

### Integration Points

- Payment gateways
- Video hosting platforms
- Authentication providers (SSO, OAuth)
- Email/SMS/push providers
- HRIS/LMS systems (via APIs/LTI)
- **MiA Agentic App** (integrated conversational interface)

### Modular Structure

- **Core LMS engine**: Core learning management functionality
- **AI Services Layer**: Course generation, recommendations, AI tutor
- **Analytics & Reporting Layer**: Performance metrics and insights
- **Organisation & Access Control Layer**: Multi-tenant management

### Operating Environment

- Web application (responsive) for modern browsers
- Integrated with MiA Agentic App
- Backend: cloud-hosted
- AI-powered features throughout

## 5. Key Business Rules

- Multi-tenant support for multiple organisations
- Assigned courses must be visually distinct from enrolled courses (different colour/badge)
- Archetype scoring uses weighted matrix calculations
- Course structure: Course → Module → Lesson
- All modules/lessons locked until enrolled/assigned
- One review per course per learner (editable, but only one)
- Reviews only allowed when course status = In Progress
- Certification information only shown if certification enabled
- Learning paths can contain multiple courses
- Course can belong to multiple learning paths
- Real-time analytics and progress tracking
- Counters update in real-time based on status changes
- Bulk upload capabilities for learners and instructors
- System-defined roles cannot be deleted, only edited (limited)
- User-defined roles can be edited and deleted

## 6. Assumptions & Dependencies

### Assumptions

- Secure API access to MiHCM and Ziksa
- APIs return complete, accurate and up-to-date data in real-time
- NLP engine can interpret colloquial, emotional, and multi-intent user queries
- Emotional sentiment detection and response moderation are reliable across supported languages
- L&D intent library is continuously updated through monitored training datasets
- No personally identifiable information (PII) is stored within AI fine-tuning datasets
- User preferences for nudges, reminders, and gamification are opt-in and reversible
- System uptime for MiA conversational services ≥ 99%

### Dependencies

- **Ziksa LMS API**: Provides all course, progress, and compliance data
- **MiHCM PDP API**: Supplies employee role, goals, and competency data
- **AI Conversational Engine (LLM)**: Processes NLP, sentiment, and generative tasks
- **Nudge Engine**: Handles reminders, challenges, and escalation triggers
- **Analytics Service**: Provides insights, skill metrics, and peer benchmarking
- **Gamification Engine**: Tracks achievements, streaks, and leaderboard ranks
- **Support / Escalation API**: Routes emotional or burnout cases to HR or Wellbeing Team
- **Feedback Management System**: Captures user course requests or frustrations
- **Policy Engine**: Manages compliance rules and audit trails

## 7. Acceptance Criteria

- MiA successfully interprets ≥ 90% of user intents related to learning, progress, or motivation
- AI responds empathetically to emotionally charged or negative sentiment queries
- User can pause, mute, or resume reminders within chat
- Sentiment analysis accurately detects emotional tone (positive, neutral, negative) in ≥ 85% of cases
- All API responses (Ziksa, MiHCM) render within 3 seconds for direct queries and 8 seconds for generative summaries
- MiA provides contextually relevant recommendations aligned to PDP and course history
- Gamification and leaderboard updates are accurate within ±5% of analytics reports
- Emotional escalation triggers (stress, burnout, anger) are routed to wellbeing resources within 30 seconds
- All privacy, bias, and fairness tests pass quarterly AI compliance audit

## 8. Document Information

- **Document Type**: Software Requirements Specification
- **Module Name**: Ziksa Rewrite
- **Project**: Ziksa
- **Version**: 1.0
- **Prepared by**: Rashika Fazali
- **Date**: 07/11/2025
- **Revised Date**: V2: 21/01/2026
- **Total Pages**: 112

---

*This summary provides a comprehensive overview of the Ziksa Rewrite V2 SRS document, covering all major features, requirements, and specifications for the AI-powered learning platform.*
