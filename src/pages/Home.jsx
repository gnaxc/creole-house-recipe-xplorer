import { useEffect, useState } from 'react';
import RecipeCard from '../components/RecipeCard.jsx';
import './pages.css';

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const load = async () => {
      try {
        setStatus('loading');
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood');
        if (!res.ok) throw new Error('Fetch failed');
        const data = await res.json();
        setRecipes((data.meals || []).slice(0, 12));
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    };

    load();
  }, []);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') return <p>Failed to load recipes.</p>;

  return (
    <section className="page">
      <h2>Recipe Catalog</h2>
      <div className="grid">
        {recipes.map((r) => (
          <RecipeCard key={r.idMeal} id={r.idMeal} title={r.strMeal} image={r.strMealThumb} />
        ))}
      </div>
    </section>
  );
}
