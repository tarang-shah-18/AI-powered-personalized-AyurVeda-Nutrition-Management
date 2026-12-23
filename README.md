# AI-Powered Personalized Ayurveda Nutrition Management

SIH hackathon web application connecting **Dosha-based Ayurvedic dietary guidance**, **food nutrition lookup**, **patient management**, **diet chart creation**, and **practitioner/patient workflows** in a single React + TypeScript interface.

## Key Modules & Routes (`src/App.tsx`)

- **Practitioner Workflow:**
  - `/dashboard` (`Dashboard.tsx`) — Practitioner overview
  - `/patients` (`Patients.tsx`, `PatientModal.tsx`) — Patient records and profiles
  - `/food-database` (`FoodDatabase.tsx`, `FoodDetailModal.tsx`, `SearchModal.tsx`) — Ayurvedic food attributes and nutritional lookup
  - `/diet-charts` (`DietCharts.tsx`, `DietChartModal.tsx`) — Personalized diet chart planning
- **Patient Workflow:**
  - `/patient-dashboard` (`PatientDashboard.tsx`) — Personal Dosha & diet summary
  - `/my-diet-charts` (`MyDietCharts.tsx`) — Assigned Ayurvedic diet plans
  - `/my-profile` (`MyProfile.tsx`) — Profile & constitution details
  - `/my-appointments` (`MyAppointments.tsx`) — Consultation scheduling
- **Landing & Navigation:** `/` (`Home.tsx`) and shared `Navigation.tsx`

## Tech Stack

- **Framework:** React 18, TypeScript, Vite (`@vitejs/plugin-react-swc`)
- **UI & Styling:** Tailwind CSS, `shadcn/ui` (Radix UI primitives), Lucide icons, Recharts, Sonner
- **State & Forms:** TanStack React Query, React Router DOM v6, React Hook Form, Zod

## Getting Started

```bash
npm install
npm run dev
```

Available scripts in `package.json`:
- `npm run dev` — Start local Vite development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint checks