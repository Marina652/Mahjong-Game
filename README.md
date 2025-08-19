# Mahjong Game

A classic Mahjong tile matching game built with React and TypeScript. This game features a traditional "turtle" layout with authentic Mahjong tiles and intuitive gameplay mechanics.

## 🎮 Game Features

- **Classic Turtle Layout**: Authentic Mahjong board layout with multiple layers
- **Tile Matching**: Match identical tiles to remove them from the board
- **Availability Rules**: Only tiles that are free on the left or right side and not covered can be selected
- **Game State Tracking**: Real-time counter for remaining tiles
- **Win/Lose Detection**: Automatic detection of game completion and win conditions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful glassmorphism design with smooth animations

## 🎯 How to Play

1. **Objective**: Clear all tiles from the board by matching identical pairs
2. **Tile Selection**: Click on tiles that are available (free on left or right side, not covered)
3. **Matching**: Select two identical tiles to remove them
4. **Strategy**: Plan your moves carefully - some tiles may become unavailable if others are removed first
5. **Victory**: Remove all tiles to win the game
6. **Game Over**: If no more matches are possible, the game ends

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── MahjongGame.tsx # Main game component
│   ├── TileComponent.tsx # Individual tile component
│   └── GameInfo.tsx    # Game status and controls
├── types/              # TypeScript type definitions
│   └── index.ts        # Game interfaces and types
├── utils/              # Game logic utilities
│   └── gameLogic.ts    # Core game mechanics
├── styles/             # CSS stylesheets
│   ├── index.css       # Global styles
│   ├── App.css         # App component styles
│   ├── MahjongGame.css # Game board styles
│   ├── TileComponent.css # Tile styles
│   └── GameInfo.css    # Game info styles
└── assets/             # Static assets (if needed)
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mahjong-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to play the game

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🎨 Tile Types

The game includes authentic Mahjong tiles:

- **Bamboo Tiles**: 1-9 bamboo (green)
- **Character Tiles**: 1-9 characters (blue)
- **Dot Tiles**: 1-9 dots (orange)
- **Dragon Tiles**: Red, Green, and White dragons (purple)
- **Wind Tiles**: East, South, West, and North winds (gray)
- **Flower Tiles**: Plum, Orchid, Chrysanthemum, and Bamboo flowers (pink)
- **Season Tiles**: Spring, Summer, Autumn, and Winter seasons (pink)

## 🔧 Technical Details

### Technologies Used

- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe JavaScript development
- **CSS3**: Modern styling with flexbox, grid, and animations
- **HTML5**: Semantic markup and accessibility

### Key Features

- **Type Safety**: Full TypeScript implementation with strict typing
- **Performance**: Optimized rendering with React.memo and useCallback
- **Responsive**: Mobile-first design with CSS media queries
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Modern CSS**: Glassmorphism effects, smooth transitions, and 3D transforms

### Game Logic

- **Board Generation**: Algorithmic creation of the turtle layout
- **Tile Availability**: Complex logic to determine which tiles can be selected
- **Match Detection**: Automatic pairing of identical tiles
- **Win Condition**: Detection of game completion and victory states
- **Stuck Detection**: Automatic detection when no more moves are possible

## 🎯 Future Enhancements

Potential features for future development:

- **Multiple Layouts**: Different board configurations
- **Timer Mode**: Time-based gameplay
- **Score System**: Points for quick matches and combos
- **Sound Effects**: Audio feedback for tile interactions
- **Undo/Redo**: Move history and reversal
- **Hint System**: Automatic suggestions for available moves
- **Difficulty Levels**: Varying board complexity
- **Multiplayer**: Online multiplayer support
- **Leaderboards**: Global and local high scores
- **Custom Themes**: Different visual themes and tile sets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Traditional Mahjong game mechanics and rules
- React and TypeScript communities for excellent documentation
- Modern CSS techniques and design inspiration

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Include steps to reproduce the problem
4. Provide your browser and operating system information

---

**Enjoy playing Mahjong! 🀄**
