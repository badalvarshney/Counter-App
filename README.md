# 🚀 PRO Level Counter App

A premium, high-end React counter application built with advanced state management, smooth animations, and a focus on visual excellence.

![Counter App Preview](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff69b4?logo=framer)

## ✨ Features

### 🧠 Advanced State Management
- **`useReducer` Implementation**: Built like a real-world production app to handle complex state transitions (Count, Steps, History, Theme, Sound).
- **LocalStorage Persistence**: Your count, theme, and sound preferences are automatically saved and restored on page reload.

### 🎨 Premium UI/UX
- **Smooth Animations**: Powered by `framer-motion` for fluid value transitions and layout shifts.
- **Glassmorphic Design**: A sleek, modern interface with dark/light mode support.
- **Micro-interactions**: Hover effects, tactile button feedback, and a "shake" animation for errors.
- **Confetti Celebration**: Reach the limit (1000) and celebrate your progress! 🎉

### 🔊 Interactive Experience
- **Web Audio API**: Custom-generated "Bubble Pop" and feedback sounds that don't rely on external files.
- **Keyboard Support**: Control the app with your keyboard (`ArrowUp`, `ArrowDown`, `R` for reset).

### 🛠️ Pro Tools
- **Step Control**: Change values by 1, 5, 10, or 100 at once.
- **History Log**: Track your last 5 changes with smooth sliding animations.
- **Smart Validation**: Buttons automatically disable if the next action would go out of bounds (0-1000).

## 🚀 Getting Started

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📂 Project Structure

```text
src/
 ├── components/
 │     ├── Counter.jsx   # Core logic & state orchestration
 │     ├── Controls.jsx  # Interactive buttons & toggles
 │     ├── Display.jsx   # Animated count & error messages
 │     └── History.jsx   # Recent activity tracker
 ├── utils/
 │     └── audio.js      # Web Audio API sound generator
 ├── App.jsx             # Main application entry
 └── index.css           # Global design system & tokens
```

## 🛠️ Tech Stack

- **React 19**
- **Vite** (Build Tool)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)
- **Canvas Confetti** (Celebrations)
- **Vanilla CSS** (Custom Design System)

---
Built with ❤️ during the **Advanced Coding Challenge**.
