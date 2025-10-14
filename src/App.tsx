import React from 'react';
import CharacterList from './components/CharacterList';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1 className="header-title">The rick and morty API</h1>
      </header>
      <main>
        <CharacterList />
      </main>
    </div>
  );
};

export default App;