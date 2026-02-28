import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './pages.css';

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const load = async () => {
      try {
        setStatus('loading');
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        if (!res.ok) throw new Error('Fetch failed');
        const data = await res.json();
        setRecipe(data.meals?.[0] || null);
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    };

    load();
  }, [id]);

  const ingredients = useMemo(() => {
    if (!recipe) return [];
    const items = [];
    for (let i = 1; i <= 20; i += 1) {
      const ing = recipe[`strIngredient${i}`];
      const meas = recipe[`strMeasure${i}`];
      if (ing && ing.trim()) items.push(`${(meas || '').trim()} ${ing.trim()}`.trim());
    }
    return items;
  }, [recipe]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') return <p>Failed to load recipe.</p>;
  if (!recipe) return <p>Recipe not found.</p>;

  return (
    <section className="page">
      <Link className="back" to="/">
        Back
      </Link>

      <h2>{recipe.strMeal}</h2>

      <img className="hero" src={recipe.strMealThumb} alt={recipe.strMeal} />

      <h3>Ingredients</h3>
      <ul>
        {ingredients.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <p className="instructions">{recipe.strInstructions}</p>
    </section>
  );
}
