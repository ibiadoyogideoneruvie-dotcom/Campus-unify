# CampusUnify 🎓⚡
### The Unified Student Social Network & Community Platform for Delta State, Nigeria

> *"Your Campus. Your Community. Your World."*

CampusUnify is an innovative, high-performance, unified student social networking ecosystem designed to connect university, polytechnic, and college students across **Delta State, Nigeria** (extensible nationwide). 

It unifies social networking, real-time messaging, educational tutorials, institutional updates, an active student marketplace, interactive educational games, and competitive leaderboards under **one central student identity** and **one connected database**.

---

## 🏛️ Supported Educational Institutions (Delta State)

CampusUnify natively supports and is seeded with data for major tertiary institutions across Delta State:

1. **Delta State University (DELSU), Abraka** *(Main Site I, II, III & Oleh Campus)*
2. **Federal University of Petroleum Resources (FUPRE), Effurun**
3. **Dennis Osadebay University (DOU), Anwai-Asaba**
4. **Delta State University of Science & Technology (DSUST), Ozoro**
5. **University of Delta (UNIDEL), Agbor** *(Agbor & Owa-Alero Campuses)*
6. **Delta State Polytechnic, Otefe-Oghara (DESPO)**
7. **Delta State Polytechnic, Ogwashi-Uku (DSPG)**
8. **College of Education, Warri (COE Warri)**
9. **College of Physical Education, Mosogar (COPEM)**
10. **Petroleum Training Institute (PTI), Effurun**
11. **Western Delta University (WDU), Oghara**
12. **Admiralty University of Nigeria (ADUN), Ibusa**
13. **Novena University, Ogume**
14. **Edwin Clark University (ECU), Kiagbodo**
15. **Delta State College of Health Technology (COHTECH), Ofuoma-Ughelli**

---

## 🚀 Key Modules & Ecosystem Features

CampusUnify is engineered as **ONE UNIFIED ECOSYSTEM** (not disconnected dashboards). Every module communicates with all others:

1. **High-Converting Landing Page:**
   - Hero banner with campus tagline
   - Live platform preview mockup
   - Supported Delta State institutions carousel
   - Key statistics counters (38,000+ Students, 15 Campuses, ₦14.8M Volume)
   - 3-step onboarding guide
   - Authentic student testimonials from DELSU, FUPRE, and DOU
   - Interactive FAQ accordion & footer
2. **Authentication & Multi-Step Onboarding:**
   - Sign In, Sign Up, and Password Recovery
   - Multi-step academic onboarding: Institution selection, Faculty, Department, Academic Level (100L - 600L, Aspirant, etc.), Admission Status (Aspirant, Newly Admitted, Returning, Final-Year, Graduate)
   - Multi-select Interest Tag Cloud (Technology, Football, Music, Fashion, Business, etc.)
   - One-Click Instant Demo Personas (test as DELSU CS student, FUPRE engineer, Aspirant, or Super Admin with 1 click!)
3. **Central Student Dashboard:**
   - Welcome card with student's institution, admission status badge, and reputation points
   - Targeted admission notices (e.g., Post-UTME cutoff alerts for Aspirants, NYSC clearance for Final-Years)
   - Quick ecosystem shortcut cards (Daily trivia challenge, marketplace highlights, recommended tutorials)
   - Top discussions stream
4. **Social Community Feed:**
   - Create text posts, attach photos, add hashtags, specify campus scope
   - 4 Feed Tabs: **For You** (personalized by student interests), **Following**, **Trending**, and **School Community** (filtered strictly to user's university)
   - Interactive Like counter, comment drawer with reply capabilities, bookmarking, and link sharing
   - Direct author Follow/Unfollow action
5. **Student Discovery & Friendship Hub:**
   - Instant search by student name, username, or department
   - Multi-facet filters: By Campus, Academic Level, and Shared Interests
   - Student cards with mutual tags, "Follow" button, and direct "Chat" button
6. **Student Messaging Application:**
   - Real-time conversation list with online/offline presence indicators
   - 1-on-1 direct chats & group conversations
   - Chat bubbles, timestamps, read receipts
   - Photo attachment sharing and voice note recording simulation UI
   - Cross-module integration with Marketplace (clicking "Contact Seller" instantly launches chat with pre-filled item inquiry)
7. **Playable Gaming Zone:**
   - **Game 1: General Knowledge Trivia** (6 questions on Delta State history, River Ethiope, Nigerian geography, and science with instant feedback and explanations)
   - **Game 2: Campus Word Challenge** (Anagram unscrambling with clues and live timer)
   - **Game 3: Mathematics Challenge** (30-second rapid mental arithmetic speed sprint)
   - Winning games automatically increments student reputation points and triggers celebratory **canvas-confetti**!
8. **Student Marketplace (₦):**
   - Listings denominated in **Nigerian Naira (₦)**
   - Categories: Phones & Gadgets, Laptops, Fashion, Accommodation Lodges, Books & Study Sets, Electronics, Food
   - Price slider filter & search
   - "+ Post a Listing" modal with photo presets
   - "Contact Seller" button that seamlessly starts a real-time chat with the seller
   - Favorites list
9. **Leaderboard & Reward System:**
   - Filter by timeframe: Daily, Weekly, Monthly, All-Time
   - Categories: Overall Standings, Gaming Champions, Top Learners, and **Campus vs Campus Derby** (DELSU vs FUPRE vs DOU vs DSUST vs UNIDEL)
   - Gold, Silver, and Bronze Top 3 podium display
   - Full rankings table with breakdown of social, gaming, and learning points
10. **Learning & Tutorial Centre:**
    - Curated courses (React & Supabase, Petroleum Reservoir Engineering, Post-UTME Masterclass, Freelance Marketing)
    - Syllabus & lecture outline modal
    - Course enrollment & progress tracker
    - Downloadable screening past questions (.PDF)
11. **School Information Centre:**
    - Segmented by admission stage:
      - **Aspirants:** Cut-off marks, JAMB requirements, screening guidelines
      - **Newly Admitted:** Acceptance fee, physical clearance schedule, orientation
      - **Returning Students:** Exam timetables, course registration deadlines
      - **Final-Year Students & Alumni:** Project submission, NYSC Senate list, graduation
    - Filter by specific Delta State tertiary institution
    - Clear visual distinction: **"Verified School Notice"** vs **"Community Notice"**
12. **Student Profile Pages:**
    - Banner cover photo, avatar with verified badge, academic identity pill
    - Bio editing, follower/following counts, reputation points
    - Tabs for Posts, Marketplace Listings, Badges & Honors, and Interests
13. **Settings & Privacy:**
    - Visibility controls (hide phone, hide email, public profile toggle, allow peer DMs)
    - Dark mode and light mode theme switcher
    - Notification preferences
    - Session sign-out
14. **Administrator Dashboard:**
    - Role-based access control (Super Admin, Administrator, Moderator, Instructor, Student)
    - Real-time platform metrics & university student breakdown
    - Content moderation queue (resolve or dismiss flagged posts)
    - Official verified bulletin publisher

---

## 🛠️ Technology Stack

* **Frontend:** React 19 + Vite (Fast HMR & Optimized Bundler)
* **Styling:** Vanilla CSS Master Design System (`src/index.css`) with CSS custom properties, HSL color tokens, dark/light modes, glassmorphism, and responsive breakpoints (No Tailwind lock-in)
* **Icons:** `lucide-react`
* **Animations & FX:** `canvas-confetti`
* **Backend:** Supabase (Auth, PostgreSQL Database, Realtime, Storage, Row Level Security)
* **Autonomous Local Fallback:** Built-in persistence store that guarantees 100% interactive functionality out-of-the-box before Supabase API keys are configured, and switches seamlessly to live Supabase once keys are set in `.env`!

---

## 📁 Project Folder Structure

```
CampusUnify/
├── public/
│   └── favicon.svg               # Custom modern interconnected campus crest logo
├── src/
│   ├── components/
│   │   ├── AuthModal.jsx         # Sign in, register multi-step onboarding, demo personas
│   │   ├── CreatePostModal.jsx   # Create post modal with tags, campus scope, photo
│   │   ├── LandingPage.jsx       # Public landing page with hero, mockup, FAQ, testimonials
│   │   ├── Navbar.jsx            # Top bar with search, create post, theme toggle, profile menu
│   │   ├── RightSidebar.jsx      # Bulletins, trending Delta tags, suggested peers, champions
│   │   ├── Sidebar.jsx           # Left navigation rail for all 12 modules
│   │   └── ToastContainer.jsx    # Animated notification toast system
│   ├── context/
│   │   ├── AppContext.jsx        # Ecosystem state (posts, chats, marketplace, games, leaderboard)
│   │   └── AuthContext.jsx       # User identity, session, registration, demo switcher
│   ├── data/
│   │   └── mockData.js           # Seed data for 15 Delta institutions, faculties, posts, games
│   ├── lib/
│   │   └── supabase.js           # Supabase client initializer with graceful fallback detection
│   ├── views/
│   │   ├── AdminView.jsx         # Administrator hub, moderation, verified bulletin publisher
│   │   ├── DashboardView.jsx     # Central student control center with personalized alerts
│   │   ├── DiscoverStudentsView.jsx # Search & filters across Delta campuses and departments
│   │   ├── GamingView.jsx        # 3 playable games (Trivia, Word Challenge, Math Sprint)
│   │   ├── LeaderboardView.jsx   # Statewide rankings, podium top 3, campus derby
│   │   ├── LearningView.jsx      # Courses, syllabus outline, downloadable past questions
│   │   ├── MarketplaceView.jsx   # Student commerce in ₦ with direct seller chat
│   │   ├── MessagingView.jsx     # Full chat app with online presence and attachments
│   │   ├── ProfileView.jsx       # Student profile with posts, listings, badges, bio edit
│   │   ├── SchoolInfoView.jsx    # Bulletins categorized by Aspirant, Fresher, Returning, Final-Year
│   │   ├── SettingsView.jsx      # Privacy toggles, theme switcher, notification settings
│   │   └── SocialFeedView.jsx    # Community feed (For You, Following, Trending, Campus)
│   ├── App.css                   # Responsive layout overrides
│   ├── App.jsx                   # Master ecosystem view router and mobile bottom bar
│   ├── index.css                 # Master Vanilla CSS design system
│   └── main.jsx                  # Application entry point
├── supabase/
│   └── schema.sql                # Complete 30-table Supabase PostgreSQL schema with RLS & seed data
├── .env.example                  # Environment variable template
├── .env                          # Local environment settings
├── index.html                    # SEO meta tags, Google Fonts (Plus Jakarta Sans & Outfit)
├── package.json
└── vite.config.js
```

---

## 💻 Local Installation & Setup

### 1. Prerequisites
Ensure you have **Node.js (v18+)** installed on your system.

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser. The application will start immediately with the persistent local engine.

---

## 🗄️ Supabase Cloud Database Setup

To connect live Supabase cloud:

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** in your Supabase dashboard.
3. Open `supabase/schema.sql` from this repository, paste the entire SQL contents into the SQL Editor, and click **Run**.
   * This creates all **30 tables** (`profiles`, `institutions`, `departments`, `posts`, `messages`, `products`, `games`, `leaderboard`, `school_announcements`, etc.).
   * Enables Row Level Security (RLS) policies.
   * Seeds Delta State institutions and default categories.
4. Go to **Project Settings** -> **API** in Supabase and copy:
   * `Project URL`
   * `anon / public API key`
5. Open `.env` in this project and paste your keys:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
6. Restart your dev server (`npm run dev`). CampusUnify will automatically detect the credentials and connect to your live Supabase cloud database!

---

## 🚢 Deployment Instructions

### Deploy to Vercel (Recommended)

1. Push your code to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of CampusUnify Delta State Student Ecosystem"
   git branch -M main
   git remote add origin https://github.com/your-username/CampusUnify.git
   git push -u origin main
   ```
2. Log into [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `CampusUnify` repository.
4. In **Build & Development Settings**:
   * Framework Preset: `Vite`
   * Build Command: `npm run build`
   * Output Directory: `dist`
5. In **Environment Variables**, add:
   * `VITE_SUPABASE_URL`
   * `VITE_SUPABASE_ANON_KEY`
6. Click **Deploy**. Vercel will build and deploy your app with global CDN distribution!

---

## 🔐 Authentication & Access Control

Access to CampusUnify is strictly gated: **all visitors must log in or create an account before accessing the internal student platform**.

### 1. Administrator Portal Access
* **Admin Login Route:** Click **"🛡️ Admin Portal"** in the top navigation or hero section.
* **Master Admin Credentials:**
  * **Email:** `admin@campusunify.ng`
  * **Password:** `admin123`
  * *(Or simply click the **"⚡ 1-Click Auto Sign In as Super Admin"** button)*
* **Privileges:** Grants immediate access to the **Administrator Hub** (`AdminView.jsx`) with Super Admin authority to review reported content, broadcast official verified bulletins with university seals, and view campus-by-campus metrics.

### 2. New Student Account Creation (Registration)
* **Registration Route:** Click **"✨ Create Account"** or **"Get Started Free"**.
* **Step 1:** Full name, student username, email, phone (optional), password, and avatar selection.
* **Step 2:** Select your Delta State tertiary institution (DELSU, FUPRE, DOU, DSUST, UNIDEL, Poly Otefe, Ogwashi-Uku, COE Warri, etc.), Faculty, Department, Level (`100L` - `600L`, `Aspirant`, etc.), and Admission Status (`Aspirant`, `Newly Admitted`, `Returning Student`, `Final-Year Student`, `Graduate`).
* **Step 3:** Select areas of interest (Technology, Football, Music, Fashion, Business, etc.) to automatically customize your personal campus feed.
* **Welcome Reward:** New accounts automatically receive **+100 Reputation Points** and a **New Pioneer** badge!

### 3. Student Sign In & Demo Personas
* For returning students, enter your registered email and password.
* You can also use the one-click demo personas (DELSU student, FUPRE student, Aspirant, etc.) for quick evaluation.

---

## 📄 License & Ownership
Created for students across Delta State and Nigeria. Built with modern, clean, and scalable web technologies.

