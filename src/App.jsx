import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import RecipeDetails from './pages/RecipeDetails.jsx';
import './App.css';

export default function App() {
  return (
    <div className="app">

      <header className="header">

        <div className="header-inner">

          <img
            src="/uw-logo.png"
            alt="UW Logo"
            className="logo"
          />

          <h1>
            Creole House Recipe Xplorer
          </h1>

        </div>

      </header>

      <main className="main">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/recipe/:id" element={<RecipeDetails />} />

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>

      </main>

      <footer className="footer">

        Creole House Recipe Xplorer |
        JSCRIPT 320 Final Project - G - The Creator

      </footer>

    </div>
  );
}