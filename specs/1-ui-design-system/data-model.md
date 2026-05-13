# Data Model: UI/UX Design System

## Component Entities

### 1. Button Component
- **Properties**:
  - variant: 'primary' | 'secondary' | 'outline' | 'ghost'
  - size: 'sm' | 'md' | 'lg'
  - disabled: boolean
  - loading: boolean
  - icon: string (optional)
  - iconPosition: 'left' | 'right'
- **Relationships**: None
- **State**: enabled/disabled/loading
- **Validation**: Must have text or icon

### 2. Card Component
- **Properties**:
  - variant: 'default' | 'glassmorphic'
  - hoverEffect: boolean
  - borderRadius: 'sm' | 'md' | 'lg' | 'full'
  - shadow: 'sm' | 'md' | 'lg' | 'glow'
- **Relationships**: Contains other UI components
- **State**: normal/hover/focus

### 3. Modal Component
- **Properties**:
  - open: boolean
  - title: string
  - size: 'sm' | 'md' | 'lg' | 'xl'
  - backdropDismiss: boolean
- **Relationships**: Contains header, body, footer components
- **State**: open/closed

### 4. Toast Notification
- **Properties**:
  - variant: 'success' | 'error' | 'info' | 'warning'
  - message: string
  - duration: number (milliseconds)
  - closable: boolean
  - position: 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center'
- **Relationships**: Self-contained component
- **State**: visible/dismissed

### 5. Data Table
- **Properties**:
  - columns: Array of column definitions
  - data: Array of row data
  - sortable: boolean
  - searchable: boolean
  - pagination: boolean
- **Relationships**: Contains rows, cells
- **State**: loading/ready/error

### 6. Avatar Component
- **Properties**:
  - src: string (optional)
  - fallback: string
  - size: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  - status: 'online' | 'offline' | 'away' (optional)
- **Relationships**: Self-contained
- **State**: loaded/error

### 7. Badge Component
- **Properties**:
  - variant: 'status' | 'difficulty'
  - type: varies by variant (active/inactive/warning/error or easy/medium/hard)
  - size: 'sm' | 'md'
- **Relationships**: Self-contained
- **State**: static

### 8. Progress Bar
- **Properties**:
  - value: number (0-100)
  - max: number (default 100)
  - showLabel: boolean
  - animated: boolean
- **Relationships**: Self-contained
- **State**: indeterminate/determinate

### 9. Tabs Component
- **Properties**:
  - orientation: 'horizontal' | 'vertical'
  - activationMode: 'manual' | 'automatic'
- **Relationships**: Contains tab triggers and content panels
- **State**: active tab index

### 10. Dropdown Menu
- **Properties**:
  - trigger: ReactNode
  - placement: 'top' | 'bottom' | 'left' | 'right'
  - open: boolean
- **Relationships**: Contains menu items
- **State**: open/closed

## Theme Entities

### 1. Color Palette
- **Properties**:
  - primary: '#0EA5E9' (cyan)
  - primaryHover: '#0284C7' (darker cyan)
  - accent: '#14B8A6' (teal)
  - accentHover: '#0D9488' (darker teal)
  - success: '#10B981'
  - warning: '#F59E0B'
  - error: '#EF4444'
  - info: '#3B82F6'
  - background: '#FFFFFF' (light) | '#0F172A' (dark)
  - foreground: '#0F172A' (light) | '#F8FAFC' (dark)
- **Relationships**: Used by all UI components
- **State**: light/dark mode

### 2. Typography System
- **Properties**:
  - fontFamily: 'Inter' (body), 'Cal Sans' (headings), 'JetBrains Mono' (code)
  - fontSize: display, h1-h4, bodyLarge, body, small, tiny
  - fontWeight: varies by element
  - lineHeight: varies by element
- **Relationships**: Applied to text elements
- **State**: None

### 3. Spacing System
- **Properties**:
  - spacingScale: 0, 1, 2, 3, 4, 6, 8, 12, 16, 20 (in px)
  - containerPadding: 16px (mobile), 24px (desktop)
- **Relationships**: Used by layout components
- **State**: None

### 4. Animation System
- **Properties**:
  - transitionSpeed: fast (150ms), normal (300ms), slow (500ms)
  - easing: 'ease-in-out' (default)
  - animationTypes: fade, slide, scale, bounce
- **Relationships**: Applied to interactive components
- **State**: playing, paused, completed

## User State Entities

### 1. Theme Preference
- **Properties**:
  - mode: 'light' | 'dark' | 'system'
  - lastUpdated: Date
- **Relationships**: Affects all UI components
- **State**: persisted in localStorage

### 2. Component States
- **Properties**:
  - hovered: boolean
  - focused: boolean
  - pressed: boolean
  - selected: boolean
- **Relationships**: Applied to interactive components
- **State**: Dynamic based on user interaction