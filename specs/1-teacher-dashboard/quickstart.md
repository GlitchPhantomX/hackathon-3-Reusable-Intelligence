# Quickstart Guide: Teacher Dashboard

## Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager
- Next.js 14 installed
- Access to PostgreSQL database
- LearnFlow backend services running

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd learnflow-app
```

### 2. Install Dependencies
```bash
cd frontend
npm install
# or
yarn install
```

### 3. Environment Configuration
Create a `.env.local` file in the `frontend` directory:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:8000
NEXT_PUBLIC_TEACHER_FEATURE_ENABLED=true
```

### 4. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

The teacher dashboard will be available at `http://localhost:3000/teacher`

## Key Components

### Main Pages
- `/teacher` - Dashboard overview with stats and charts
- `/teacher/students` - Student management with grid/table views
- `/teacher/students/[id]` - Individual student detail view
- `/teacher/analytics` - Comprehensive analytics dashboard
- `/teacher/struggles` - Student struggle alerts
- `/teacher/exercises` - Exercise management and creation

### Component Structure
- `components/teacher/layout/` - Navigation and layout components
- `components/teacher/students/` - Student-specific UI components
- `components/teacher/analytics/` - Data visualization components
- `components/teacher/exercises/` - Exercise creation/editing components
- `components/teacher/shared/` - Shared utility components

## API Endpoints Used

### Teacher-Specific Endpoints
- `GET /api/teacher/overview` - Dashboard statistics
- `GET /api/teacher/students` - Student list
- `GET /api/teacher/students/:id` - Individual student data
- `GET /api/teacher/analytics` - Analytics data
- `GET /api/teacher/exercises` - Exercise list
- `POST /api/teacher/exercises` - Create new exercise

### Real-time Updates
- WebSocket connection at `/api/ws/teacher-updates` for live struggle alerts
- Polling every 30 seconds for other updates

## Styling and Theming

The dashboard uses:
- Tailwind CSS for utility-first styling
- Shadcn UI components for consistent UI elements
- Lucide React for icons
- Recharts for data visualization
- Framer Motion for animations

Color scheme follows the teacher brand colors:
- Primary: Cyan (#0EA5E9)
- Accent: Teal (#14B8A6)
- Warning: Orange (#F97316)
- Danger: Red (#EF4444)
- Info: Blue (#3B82F6)

## Testing

### Unit Tests
```bash
npm run test
# or
yarn test
```

### End-to-End Tests
```bash
npm run test:e2e
# or
yarn test:e2e
```

## Deployment

### Build for Production
```bash
npm run build
# or
yarn build
```

### Run Production Build
```bash
npm start
# or
yarn start
```

## Troubleshooting

### Common Issues
1. **Page not loading**: Ensure backend services are running and API endpoints are accessible
2. **Charts not displaying**: Verify data is being returned from analytics endpoints
3. **Real-time updates not working**: Check WebSocket connection and polling intervals
4. **Authentication errors**: Verify teacher session and permissions

### Performance
- Dashboard loads in under 3 seconds
- Charts render in under 2 seconds
- Filtering responds in under 1 second
- Pagination handles large datasets efficiently