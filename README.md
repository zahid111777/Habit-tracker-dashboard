# 📅 Habit Tracker Dashboard

A modern, interactive React application for tracking and visualizing monthly habits. Features two distinct dashboard views (Grid and Calendar) with persistent local storage, no backend required.

![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-teal)

---

## 🎯 Features

✨ **Two Dashboard Views**
- **Dashboard A (Grid View)**: Monthly grid layout showing daily check-ins for each habit
- **Dashboard B (Calendar View)**: Traditional calendar layout with habit completion indicators

🔄 **View Switching**: Toggle between dashboard views seamlessly

📊 **Success Metrics**: Real-time calculation of habit completion rates and progress

🏠 **Local Storage**: All data persists automatically—no server or database needed

🎨 **Modern UI**: Built with Tailwind CSS and shadcn/ui components

📅 **Month Navigation**: Easy month and year selection for historical tracking

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS |
| **UI Components** | shadcn/ui |
| **Charts** | Recharts |
| **State Management** | React Context API + useReducer |
| **Persistence** | localStorage |
| **Icons** | lucide-react |
| **Date Handling** | date-fns |

---

## 📁 Project Structure

```
Habit tracker dashboard/
├── README.md                          # Project overview (this file)
├── code_explainer.md                  # Architecture and design documentation
├── HabitTracker_Copilot_Prompt.md     # Build specification and component guide
└── habit-tracker/                     # Main React application
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── eslint.config.js
    ├── index.html
    ├── public/
    ├── src/
    │   ├── main.tsx                   # React entry point
    │   ├── App.tsx                    # Main app component
    │   ├── context/                   # Global state management
    │   ├── hooks/                     # Custom React hooks
    │   ├── components/                # React components
    │   ├── pages/                     # Page-level components
    │   ├── types/                     # TypeScript type definitions
    │   ├── utils/                     # Utility functions
    │   └── styles/                    # Global styles
    └── dist/                          # Build output (generated)
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 16+ or **npm** 7+

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd "Habit tracker dashboard/habit-tracker"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - The app will be available at `http://localhost:5173` (or the URL shown in terminal)

### Build for Production

```bash
npm run build
```

The optimized production build will be created in the `dist/` folder.

---

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| **HabitTracker_Copilot_Prompt.md** | Complete build specification, component architecture, and implementation guide |
| **code_explainer.md** | Technical design documentation and code explanations |
| **habit-tracker/README.md** | Vite + React template setup documentation |

---

## 🎮 How to Use

1. **Add Habits**: Use the sidebar to create new habits you want to track
2. **Daily Check-ins**: Click on daily cells to mark habits as completed
3. **Set Goals**: Set monthly goals for each habit
4. **Track Progress**: View success rates and completion metrics in real-time
5. **Switch Views**: Toggle between Grid and Calendar views using the view switcher
6. **Navigate Months**: Select different months to view historical data

---

## 💾 Data Storage

- All habit data and daily check-ins are automatically saved to browser `localStorage`
- Data persists across browser sessions
- Clearing browser data will reset all tracked habits

---

## 🔧 Available Scripts

From the `habit-tracker` directory:

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

## 📝 Component Architecture

### Core Components

**Layout**
- `AppShell`: Main container with header and view switching
- `Sidebar`: Habit management and creation interface

**Shared**
- `MonthPicker`: Month/year navigation
- `ViewToggle`: Dashboard view switcher
- `ProgressBar`: Visual progress indicator
- `StatBadge`: Reusable metric display

**Dashboard A (Grid View)**
- `DashboardA`: Container component
- `GridHeader`: Column headers for days 1-31
- `HabitRow`: Individual habit row with daily cells
- `DayCell`: Clickable daily check-in cell
- `SuccessRatePanel`: Overall completion metrics

**Dashboard B (Calendar View)**
- `DashboardB`: Container component
- `CalendarGrid`: Calendar layout
- `CalendarDay`: Individual calendar day
- `HabitSummaryList`: Habit completion overview
- `LegendPanel`: Completion indicators legend

### State Management

Global state managed via `HabitContext.tsx`:
- Habit definitions and metadata
- Daily check-in logs
- Active month/year
- Current dashboard view

---

## 🌟 Key Features Breakdown

### Real-time Calculations
- Automatic success rate calculation
- Daily habit completion tracking
- Monthly goal progress monitoring

### Responsive Design
- Optimized for desktop and tablet views
- Smooth interactions and transitions
- Accessibility-focused UI

### Data Persistence
- Automatic localStorage synchronization
- No manual save needed
- Survives page refresh and browser restart

---

## 📧 Support & Questions

For detailed implementation information, refer to:
- `HabitTracker_Copilot_Prompt.md` - Build guide and specifications
- `code_explainer.md` - Technical architecture overview

---

## 📄 License

This project is created as a habit tracking application for personal use.

---

**Built with ❤️ using React, TypeScript, and Vite**
