# Smart Calculator 

A sleek React calculator with real-time preview, calculation history, and full keyboard support.

## Features 

- Type full expressions like `12 + 3 × 4` with correct operator precedence
- Real-time result preview as you type
- Calculation history (last 10)
- Full keyboard support (Enter, Backspace, Escape)
- Smooth animations and error handling

## Quick Start 

```bash
npm install
npm run dev
```

Open `http://localhost:5174`

## Usage 

**Keyboard:** Type numbers and operators, press `Enter` to calculate  
**Mouse:** Click buttons normally  
**History:** Click clock icon (top right)  
**Controls:** `C` = clear, `DEL` = delete last

## Tech Stack

React • Vite • Tailwind CSS • Lucide Icons

## Project Structure 

```
src/
├── components/     # Header, Display, Keypad, HistoryPanel
├── hooks/         # useCalculator (logic)
└── SmartCalculator.jsx
```