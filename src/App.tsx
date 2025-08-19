import React from 'react';
import MahjongGame from './components/MahjongGame';
import './styles/App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Mahjong Game</h1>
      </header>
      <main>
        <MahjongGame />
      </main>
    </div>
  );
}

export default App;
