# Interview-AI Hiring Platform Dashboard

## Folder Structure

```
├── app/
│   ├── api/
│   │   ├── jobs/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   ├── applications/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   └── users/
│   │       ├── route.ts
│   │       └── [id]/
│   │           └── route.ts
│   ├── dashboard/
│   │   ├── candidate/
│   │   │   ├── page.tsx
│   │   │   ├── jobs/
│   │   │   │   └── page.tsx
│   │   │   ├── applications/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   └── profile/
│   │   │       └── page.tsx
│   │   ├── recruiter/
│   │   │   ├── page.tsx
│   │   │   ├── jobs/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── applications/
│   │   │   │           └── page.tsx
│   │   │   └── candidates/
│   │   │       └── [id]/
│   │   │           └── page.tsx
│   │   └── admin/
│   │       ├── page.tsx
│   │       ├── users/
│   │       │   ├── page.tsx
│   │       │   └── [id]/
│   │       │       └── page.tsx
│   │       ├── jobs/
│   │       │   └── page.tsx
│   │       ├── applications/
│   │       │   └── page.tsx
│   │       └── settings/
│   │           └── pipeline/
│   │               └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   ├── badge.tsx
│   │   ├── dialog.tsx
│   │   ├── sheet.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── button.tsx
│   │   └── form.tsx
│   ├── dashboard/
│   │   ├── ProfileStrengthCard.tsx
│   │   ├── JobCard.tsx
│   │   ├── ApplicationsTable.tsx
│   │   ├── CandidateCard.tsx
│   │   ├── KanbanBoard.tsx
│   │   ├── EditJobDialog.tsx
│   │   ├── ResumeUploader.tsx
│   │   └── AnalyticsChart.tsx
│   └── layout/
│       ├── Sidebar.tsx
│       └── Header.tsx
├── lib/
│   ├── supabase.ts
│   ├── utils.ts
│   └── validations.ts
├── stores/
│   ├── useAuthStore.ts
│   ├── useUIStore.ts
│   └── useFiltersStore.ts
├── hooks/
│   ├── useJobs.ts
│   ├── useApplications.ts
│   ├── useCreateJob.ts
│   ├── useUpdateJob.ts
│   ├── useCandidateProfile.ts
│   ├── useRecruiterProfile.ts
│   └── useAdminUsers.ts
├── types/
│   └── database.ts
└── middleware.ts
```

## Tech Stack
- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Shadcn UI
- Supabase
- React Query
- Zustand
- Zod
#
# 🎯 Demo Mode - No Login Required!

The system is now configured for **demo mode** with no authentication barriers:

### ✅ What's Available:
- **Free Navigation** - Access all dashboard types without login
- **Role Switching** - Easy sidebar navigation between roles
- **Demo Data** - Realistic sample data for all features
- **Full Functionality** - All features work seamlessly

### 🌐 Access Points:
- **Homepage:** http://localhost:3000
- **Candidate Dashboard:** http://localhost:3000/dashboard/candidate
- **Recruiter Dashboard:** http://localhost:3000/dashboard/recruiter
- **Admin Dashboard:** http://localhost:3000/dashboard/admin

### 🎮 How to Explore:
1. Visit the homepage and choose any role
2. Use the sidebar "Switch Role" section to change perspectives
3. Explore all features with realistic demo data
4. No registration or login required!

### 🔧 Production Setup (When Ready):
1. Update `middleware.ts` to enable authentication
2. Set up Supabase project and update `.env.local`
3. Create database tables from `types/database.ts`
4. Replace demo data with real Supabase queries

**Perfect for demos, testing, and showcasing the complete hiring platform experience!** 🚀