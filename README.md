# Memo Editor - Professional Document Management

A comprehensive, password-protected memo editor with dynamic charts, tables, and infographics. Built with Next.js 16, React 19, TypeScript, and Recharts.

## Live Access

- **URL**: http://localhost:3000 (after running `npm run dev`)
- **Password**: `memo2024`

## Features

### 1. Password Protection
- Secure password gate before accessing the document
- Professional login interface with animated background
- Password visibility toggle

### 2. View and Edit Modes
- **View Mode**: Clean, read-only presentation of the memo
- **Edit Mode**: Full editing capabilities with visual feedback
  - Green status indicator when edit mode is active
  - Drag handle hints for section reordering

### 3. Section Management
- Add new sections
- Select sections (highlighted with blue border)
- Reorder sections via drag-and-drop
- Delete sections
- Edit section titles inline
- Collapse/expand sections

### 4. Block System
Blocks are content containers within sections. Each block supports:
- Predefined dimensions (1/4, 2/4, 3/4, or full width)
- Dynamic resizing via +/- controls
- Context-aware hover toolbar

#### Block Types:

**Text Block**
- Rich text editing
- Auto-save on change

**Chart Block**
- **Chart Types**: Line, Bar, Area, Pie
- **Metrics**: Revenue, Expense, Sales Volumes, Market Size, Fundraise Target
- **Time Periods**: Last 3, 6, or 12 months
- **Intervals**: Monthly, Quarterly, Yearly
- **Multi-Metric Support**: Display 2+ metrics together
- Real-time data fetching from mock API

**Table Block**
- Dynamic rows and columns
- Multiple input types:
  - Text
  - Number
  - Currency (auto-formatted with $ symbol)
  - Percentage (auto-formatted with % symbol)
  - Date
  - Select (dropdown)
- Add/remove rows and columns
- Inline cell editing

**Infographic Block**
Six infographic types, all dynamically adjustable:
1. **Metrics**: Grid of cards with icons and values
2. **Timeline**: Horizontal milestone display
3. **Process**: Step-by-step flow with numbered steps
4. **Funnel**: Width-based comparison bars
5. **Radial**: Pie/donut chart with legend
6. **Comparison**: Side-by-side metric comparison

Features for all infographic types:
- Add/remove elements
- Edit labels and values
- Change icons (16 options)
- Color picker (10 professional colors)
- Auto-adjusts to block dimensions

### 5. Dynamic Hover Toolbar
Context-aware toolbar that appears on selection:
- **Section Toolbar**: Move Up, Move Down, Delete
- **Block Toolbar**: Type-specific actions + Delete

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **State Management**: Zustand
- **Charts**: Recharts
- **Drag & Drop**: @hello-pangea/dnd
- **Icons**: Lucide React
- **Styling**: CSS with CSS Variables (dark theme)

## Project Structure

```
app/
├── components/
│   ├── PasswordGate.tsx     # Login screen
│   ├── Header.tsx           # Top header with mode toggle
│   ├── MemoEditor.tsx       # Main editor container
│   ├── SectionRenderer.tsx  # Section display/editing
│   ├── SectionToolbar.tsx   # Section action buttons
│   ├── BlockRenderer.tsx    # Block display/editing
│   ├── BlockToolbar.tsx     # Block action buttons
│   ├── ChartBlock.tsx       # Dynamic chart component
│   ├── TableBlock.tsx       # Dynamic table component
│   └── InfographicBlock.tsx # Dynamic infographic component
├── lib/
│   ├── store.ts             # Zustand state management
│   └── mockApi.ts           # Mock data API
├── types/
│   └── index.ts             # TypeScript type definitions
├── globals.css              # Complete styling
├── layout.tsx               # Root layout
└── page.tsx                 # Main page component
```

## Design Decisions

### Why Zustand?
- Lightweight (compared to Redux)
- Simple API with hooks
- No boilerplate
- Built-in TypeScript support

### Why CSS Variables?
- Easy theming
- Consistent design tokens
- Runtime flexibility
- No build-time CSS-in-JS overhead

### Why Recharts?
- React-first design
- Responsive container support
- Extensive customization
- Good TypeScript support

### Dark Theme
- Professional appearance
- Reduced eye strain
- Modern aesthetic
- Better contrast for data visualization

## Mock API

The mock API simulates backend data fetching:
- `fetchMetricData()`: Returns time-series data for selected metrics
- `fetchMetricSnapshot()`: Returns current snapshot values
- Includes realistic data generation with trends and variance
- 200-300ms simulated latency

## Key Design Patterns

### Block Content Adaptation
All blocks automatically adjust their content to fit their dimensions:
- Charts resize responsively
- Tables show horizontal scroll when needed
- Infographics reflow based on available width

### Component Composition
Each component is self-contained:
- Own state management
- Own styling
- Clear props interface
- Separation of concerns

### Edit Mode Detection
Components check `isEditMode` from store to:
- Show/hide editing controls
- Enable/disable click handlers
- Display selection indicators

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# Navigate to http://localhost:3000
# Enter password: memo2024
```

## Building for Production

```bash
# Create production build
npm run build

# Start production server
npm run start
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- Focus indicators
- Semantic HTML structure

## Author

Developed as a technical assessment demonstrating:
- Modern React patterns
- State management
- Data visualization
- Responsive design
- User experience design
