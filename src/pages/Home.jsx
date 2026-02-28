import { useEffect, useMemo, useState } from 'react';
import RecipeCard from '../components/RecipeCard.jsx';
import './pages.css';

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setStatus('loading');
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood');
        if (!res.ok) throw new Error('Fetch failed');
        const data = await res.json();
        setRecipes((data.meals || []).slice(0, 50));
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    };

    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return recipes;
    return recipes.filter((r) => r.strMeal.toLowerCase().includes(q));
  }, [recipes, query]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') return <p>Failed to load recipes.</p>;

  return (
    <section className="page">
      <h2>Recipe Catalog</h2>

      <div className="searchRow">
        <input
          className="searchInput"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes..."
          aria-label="Search recipes"
        />
        <div className="searchMeta">
          {filtered.length} result{filtered.length === 1 ? '' : 's'}
        </div>
      </div>

      <div className="grid">
        {filtered.map((r) => (
          <RecipeCard key={r.idMeal} id={r.idMeal} title={r.strMeal} image={r.strMealThumb} />
        ))}
      </div>
    </section>
  );
}