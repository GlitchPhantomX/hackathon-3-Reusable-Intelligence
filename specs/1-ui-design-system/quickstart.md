# Quickstart Guide: UI/UX Design System

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git for version control
- Code editor (VS Code recommended)

## Setup Instructions

### 1. Clone the Repository
```bash
git clone [repository-url]
cd learnflow-app
```

### 2. Install Dependencies
```bash
cd frontend
npm install
# or
yarn install
```

### 3. Configure Environment
Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_NAME=LearnFlow
NEXT_PUBLIC_THEME=cyan-teal
```

### 4. Start Development Server
```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` to see the application running.

## Key Directories

```
frontend/
├── src/
│   ├── app/          # Next.js pages and routing
│   ├── components/   # Reusable UI components
│   │   ├── ui/       # Base components (buttons, cards, etc.)
│   │   ├── landing/  # Landing page components
│   │   ├── dashboard/ # Dashboard components
│   │   └── teacher/  # Teacher dashboard components
│   ├── lib/          # Utilities and constants
│   ├── hooks/        # Custom React hooks
│   └── styles/       # Global styles and themes
└── public/           # Static assets
```

## Using the Design System

### 1. Import Components
```tsx
import { Button, Card, Avatar } from '@/components/ui'
```

### 2. Apply Theme
The design system automatically applies the cyan-teal theme based on user preferences:
```tsx
// Theme is applied globally via globals.css
// Dark mode toggle is available in the UI
```

### 3. Responsive Design
All components are responsive by default:
```tsx
// Components adapt to mobile, tablet, and desktop
<Card className="md:w-1/3 lg:w-1/4" />
```

## Running Tests

```bash
# Run unit tests
npm run test
# or
yarn test

# Run e2e tests
npm run test:e2e
# or
yarn test:e2e
```

## Building for Production

```bash
npm run build
npm run start
```

## Theming

### Color Palette
- Primary: `#0EA5E9` (Cyan)
- Accent: `#14B8A6` (Teal)
- Success: `#10B981`
- Warning: `#F59E0B`
- Error: `#EF4444`

### Typography
- Headings: 'Cal Sans' or 'Inter' (bold)
- Body: 'Inter' (regular)
- Code: 'JetBrains Mono'

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests
- `npm run storybook` - Start Storybook for component development