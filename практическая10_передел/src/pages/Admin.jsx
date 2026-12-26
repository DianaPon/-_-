import { useState, useEffect } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    const [usersRes, recipesRes] = await Promise.all([
      api.get('/users'),
      api.get('/recipes')
    ]);
    setUsers(usersRes.data);
    setRecipes(recipesRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddRecipe = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/recipes', {
        title,
        ingredients,
        description,
        image,
        authorId: user.id,
        createdAt: new Date().toISOString()
      });
      setTitle('');
      setIngredients('');
      setDescription('');
      loadData();
    } catch (err) {
      setError('Ошибка добавления рецепта: ' + err.message);
    }
  };

  const handleDeleteRecipe = async (id) => {
    await api.delete(`/recipes/${id}`);
    loadData();
  };

  const handleDeleteUser = async (id) => {
    await api.delete(`/users/${id}`);
    loadData();
  };

  const handleToggleRole = async (u) => {
    const newRole = u.role === 'admin' ? 'user' : 'admin';
    await api.patch(`/users/${u.id}`, { role: newRole });
    loadData();
  };

  return (
    <div className="container" style={{ padding: '2rem 20px' }}>
      <h1 style={{ marginBottom: '1.5rem', color: '#36251A' }}>Панель администратора</h1>

      <section style={{
        backgroundColor: '#fff', padding: '1.5rem', borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(54,37,26,0.15)', marginBottom: '2rem'
      }}>
        <h2 style={{ marginBottom: '1rem', color: '#6E1720' }}>Добавить рецепт</h2>
        {error && <div style={{ color: '#6E1720' }}>{error}</div>}
        <form onSubmit={handleAddRecipe} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <input
            type="text" placeholder="Название" value={title}
            onChange={(e) => setTitle(e.target.value)} required
            style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
          />
          <input
            type="text" placeholder="Ингредиенты (через запятую)" value={ingredients}
            onChange={(e) => setIngredients(e.target.value)} required
            style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
          />
          <input
  type="text" placeholder="Ссылка на картинку (URL)" value={image}
  onChange={(e) => setImage(e.target.value)}
  style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
          />
          <textarea
            placeholder="Описание" value={description}
            onChange={(e) => setDescription(e.target.value)} required rows={3}
            style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
          />
          <button type="submit" style={{
            backgroundColor: '#6E1720', color: '#CDBFB4', border: 'none',
            padding: '0.8rem', borderRadius: '6px', fontWeight: 'bold'
          }}>
            Добавить рецепт
          </button>
        </form>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', color: '#36251A' }}>Все рецепты ({recipes.length})</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {recipes.map((r) => (
            <div key={r.id} style={{
              backgroundColor: '#fff', padding: '1rem', borderRadius: '8px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              borderLeft: '4px solid #6E1720', flexWrap: 'wrap', gap: '0.5rem'
            }}>
              <div>
                <strong>{r.title}</strong>
                <div style={{ fontSize: '0.85rem', color: '#6E1720' }}>{r.ingredients}</div>
              </div>
              <button onClick={() => handleDeleteRecipe(r.id)} style={{
                backgroundColor: '#36251A', color: '#CDBFB4', border: 'none',
                padding: '0.5rem 1rem', borderRadius: '6px'
              }}>
                Удалить
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem', color: '#36251A' }}>Пользователи ({users.length})</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {users.map((u) => (
            <div key={u.id} style={{
              backgroundColor: '#fff', padding: '1rem', borderRadius: '8px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              flexWrap: 'wrap', gap: '0.5rem'
            }}>
              <div>
                <strong>{u.login}</strong> ({u.email})
                <div style={{ fontSize: '0.85rem' }}>
                  Роль: <span style={{ color: u.role === 'admin' ? '#6E1720' : '#36251A', fontWeight: 'bold' }}>{u.role}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleToggleRole(u)} style={{
                  backgroundColor: '#6E1720', color: '#CDBFB4', border: 'none',
                  padding: '0.5rem 1rem', borderRadius: '6px'
                }}>
                  {u.role === 'admin' ? 'Сделать пользователем' : 'Сделать админом'}
                </button>
                {u.id !== user.id && (
                  <button onClick={() => handleDeleteUser(u.id)} style={{
                    backgroundColor: '#36251A', color: '#CDBFB4', border: 'none',
                    padding: '0.5rem 1rem', borderRadius: '6px'
                  }}>
                    Удалить
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}