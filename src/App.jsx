import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import RecipeDetails from './pages/RecipeDetails.jsx';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Creole House Recipe Explorer</h1>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
