import { useState, useEffect } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [reviewText, setReviewText] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    Promise.all([api.get('/recipes'), api.get('/reviews')]).then(([rRes, revRes]) => {
      setRecipes(rRes.data);
      setReviews(revRes.data);
      setLoading(false);
    });
  }, []);

  const terms = search
    .toLowerCase()
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const filtered = recipes.filter((r) => {
    if (terms.length === 0) return true;
    const hay = (r.title + ' ' + r.ingredients).toLowerCase();
    return terms.every((t) => hay.includes(t));
  });

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    const newReview = {
      recipeId: selectedRecipe.id,
      userId: user?.id || 0,
      login: user?.login || 'Гость',
      text: reviewText.trim(),
      createdAt: new Date().toISOString()
    };
    const { data } = await api.post('/reviews', newReview);
    setReviews([...reviews, data]);
    setReviewText('');
  };

  if (loading) return <div className="container" style={{ padding: '2rem' }}>Загрузка...</div>;

  return (
    <div className="container" style={{ padding: '2rem 20px' }}>
      <h1 style={{ marginBottom: '1rem', color: '#36251A' }}>Все рецепты</h1>

      <input
        type="text"
        placeholder="Поиск по ингредиентам (например: курица, сыр)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%', maxWidth: '500px', padding: '0.8rem',
          borderRadius: '6px', border: '1px solid #B0AFA9',
          marginBottom: '1.5rem', backgroundColor: '#fff'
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
              backgroundColor: '#fff', borderRadius: '10px', overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(54,37,26,0.15)', borderTop: '4px solid #6E1720',
              display: 'flex', flexDirection: 'column'
            }}>
              {recipe.image && (
                <img src={recipe.image} alt={recipe.title} style={{
                  width: '100%', height: '160px', objectFit: 'cover'
                }} />
              )}
              <div style={{ padding: '1.2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ marginBottom: '0.5rem', color: '#36251A' }}>{recipe.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#6E1720', marginBottom: '0.5rem' }}>
                  <strong>Ингредиенты:</strong> {recipe.ingredients}
                </p>
                <p style={{ fontSize: '0.9rem', color: '#36251A', marginBottom: '0.8rem' }}>{recipe.description}</p>

                <div style={{ marginTop: 'auto' }}>
                  <button onClick={() => setSelectedRecipe(selectedRecipe?.id === recipe.id ? null : recipe)}
                    style={{
                      backgroundColor: '#36251A', color: '#CDBFB4', border: 'none',
                      padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.85rem'
                    }}>
                    Отзывы ({reviews.filter((r) => r.recipeId === recipe.id).length})
                  </button>
                </div>

                {selectedRecipe?.id === recipe.id && (
                  <div style={{ marginTop: '1rem', borderTop: '1px solid #eee', paddingTop: '0.8rem' }}>
                    {reviews.filter((r) => r.recipeId === recipe.id).map((rev) => (
                      <div key={rev.id} style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                        <strong>{rev.login}:</strong> {rev.text}
                      </div>
                    ))}
                    {user ? (
                      <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <textarea
                          value={reviewText} onChange={(e) => setReviewText(e.target.value)}
                          placeholder="Оставьте отзыв..." rows={2}
                          style={{ padding: '0.6rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
                        />
                        <button type="submit" style={{
                          backgroundColor: '#6E1720', color: '#CDBFB4', border: 'none',
                          padding: '0.5rem', borderRadius: '6px', fontSize: '0.85rem'
                        }}>
                          Отправить
                        </button>
                      </form>
                    ) : (
                      <p style={{ fontSize: '0.85rem' }}>Войдите, чтобы оставить отзыв</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}