# Connect 4 Game 🎮

A fully-featured Connect 4 game built with React and TypeScript, featuring responsive design, game state persistence, and comprehensive testing.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat&logo=sass&logoColor=white)
![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=flat&logo=testing-library&logoColor=white)

## 🎯 Features

### Core Gameplay
- ✅ **Two-player gameplay** with alternating Red and Yellow turns
- ✅ **Win detection** for all directions (horizontal, vertical, and both diagonals)
- ✅ **Undo functionality** to revert moves and explore different strategies
- ✅ **Reset functionality** to start a new game instantly
- ✅ **Visual feedback** with highlighted winning discs
- ✅ **Drop animation** for realistic disc placement

### Technical Features
- ✅ **Game state persistence** with localStorage (survives browser reload)
- ✅ **Responsive design** optimized for mobile, tablet, and desktop
- ✅ **Modern SCSS** architecture with BEM naming convention
- ✅ **React Context API** for clean state management (no prop drilling)
- ✅ **Comprehensive test suite** with 8 tests covering all game scenarios
- ✅ **TypeScript** for type safety and better developer experience
- ✅ **Configurable constants** (board size, win condition) for easy customization

## 🛠️ Tech Stack

- **React 18.2.0** - UI library
- **TypeScript 4.9.5** - Static typing
- **SCSS (Sass 1.93.2)** - Modern CSS with `@use` syntax
- **BEM Methodology** - Scalable CSS architecture
- **React Context API** - State management
- **React Testing Library** - Component testing
- **CRACO** - Webpack configuration without ejecting
- **localStorage API** - Game persistence

## Getting Started

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
npm install
```

## 🏗️ Project Structure

```
src/
├── App.tsx                 # Main game logic and state management
├── App.scss               # Global styles and app container
├── GameContext.tsx        # React Context for state sharing
├── components/
│   ├── Board.tsx          # Game board grid
│   ├── Board.scss
│   ├── Cell.tsx           # Individual cell with hole
│   ├── Cell.scss
│   ├── Disc.tsx           # Colored game disc
│   ├── Disc.scss
│   ├── Controls.tsx       # Undo/Reset buttons
│   ├── Controls.scss
│   ├── Info.tsx           # Turn indicator and winner banner
│   ├── Info.scss
│   └── Winner.tsx         # Winner display component
├── styles/
│   └── _variables.scss    # Design tokens (colors, spacing, etc.)
└── App.test.tsx           # Comprehensive test suite
```

## 🎨 Design

- **Color Scheme**: Red (#e74c3c) vs Yellow (#f39c12) discs
- **Layout**: CSS Grid for responsive board sizing
- **Typography**: Inter font family with system fallbacks
- **Animations**: Smooth disc drop with CSS keyframes
- **Mobile-First**: Responsive breakpoints at 600px and 768px

## 🧪 Testing

The project includes 8 comprehensive tests covering:

1. ✅ Game initialization with Red player starting
2. ✅ Player alternation between Red and Yellow
3. ✅ Undo functionality and player state
4. ✅ Reset functionality
5. ✅ Horizontal win detection
6. ✅ Vertical win detection
7. ✅ Diagonal win detection (down-right)
8. ✅ Diagonal win detection (down-left)

Run tests with:
```bash
npm test
```

## ⚙️ Configuration

### Game Constants (in `App.tsx`)
```typescript
const MAX_ROWS = 6;        // Board height
const MAX_COLS = 7;        // Board width
const DISKS_IN_A_ROW = 4;  // Discs needed to win
```

### CRACO Configuration

This project uses [CRACO](https://craco.js.org/) (Create React App Configuration Override) to customize the webpack configuration without ejecting. Specifically, it configures sass-loader to use the modern Sass API (`api: 'modern'`), which eliminates Dart Sass 2.0 deprecation warnings.

**Configuration file**: `craco.config.js`

All SCSS files use the modern `@use` syntax instead of deprecated `@import`.

## 📜 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

## 🎮 How to Play

1. **Red player** starts first
2. Click on any column to drop a disc
3. Discs fall to the lowest available position in that column
4. Players alternate turns (Red → Yellow → Red...)
5. First player to connect 4 discs in a row wins!
6. Use **Undo** to revert the last move
7. Use **Reset** to start a new game
8. Game state is automatically saved - refresh the page and continue playing!

## 🔄 Game State Management

The game uses React Context API for clean state management:

- **No prop drilling** - Components access state via `useGame()` hook
- **Centralized logic** - All game rules in `App.tsx`
- **Immutable updates** - History tracking with deep copying
- **Persistent storage** - Auto-save to localStorage on every move

## 📱 Responsive Design

The game adapts to different screen sizes:

- **Desktop (>768px)**: Side-by-side board and info panel
- **Tablet (600-768px)**: Vertical layout with comfortable spacing
- **Mobile (<600px)**: Optimized for touch with larger cells and buttons

## 🚀 Future Enhancements

Potential features for future development:

- [ ] AI opponent with difficulty levels
- [ ] Online multiplayer mode
- [ ] Game statistics and leaderboard
- [ ] Custom themes and disc colors
- [ ] Sound effects and animations
- [ ] Tournament mode
- [ ] Move history timeline

## 📝 Development Notes

### Why CRACO?
This project uses CRACO instead of ejecting to maintain upgrade compatibility while customizing the webpack configuration for modern Sass API support.

### BEM Methodology
All components follow BEM (Block Element Modifier) naming:
- `.block` - Independent component (e.g., `.disc`, `.cell`)
- `.block__element` - Part of a block (e.g., `.cell__hole`)
- `.block--modifier` - Variant of a block (e.g., `.disc--red`)

### Testing Philosophy
Tests focus on user behavior rather than implementation details, using React Testing Library's best practices.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**Adrian Cotfas**
- GitHub: [@adriancotfas](https://github.com/adriancotfas)

---

Built with ❤️ using React, TypeScript, and SCSS

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
