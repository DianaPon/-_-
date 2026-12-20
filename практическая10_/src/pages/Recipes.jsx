import { useState, useEffect } from 'react';
import api from '../api/api';

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/recipes').then((res) => {
      setRecipes(res.data);
      setLoading(false);
    });
  }, []);

  const filtered = recipes.filter((r) =>
    r.ingredients.toLowerCase().includes(search.toLowerCase()) ||
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="container" style={{ padding: '2rem' }}>Загрузка...</div>;

  return (
    <div className="container" style={{ padding: '2rem 20px' }}>
      <h1 style={{ marginBottom: '1rem', color: '#36251A' }}>Все рецепты</h1>

      <input
        type="text"
        placeholder="Поиск по ингредиентам или названию..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          maxWidth: '500px',
          padding: '0.8rem',
          borderRadius: '6px',
          border: '1px solid #B0AFA9',
          marginBottom: '1.5rem',
          backgroundColor: '#fff'
        }}
      />

      {filtered.length === 0 ? (
        <p>Ничего не найдено</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {filtered.map((recipe) => (
            <div key={recipe.id} style={{
              backgroundColor: '#fff',
              borderRadius: '10px',
              padding: '1.5rem',
              boxShadow: '0 2px 8px rgba(54,37,26,0.15)',
              borderTop: '4px solid #6E1720'
            }}>
              <h3 style={{ marginBottom: '0.5rem', color: '#36251A' }}>{recipe.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#6E1720', marginBottom: '0.5rem' }}>
                <strong>Ингредиенты:</strong> {recipe.ingredients}
              </p>
              <p style={{ fontSize: '0.9rem', color: '#36251A' }}>{recipe.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}