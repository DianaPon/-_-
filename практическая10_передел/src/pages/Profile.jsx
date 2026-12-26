import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [login, setLogin] = useState(user.login);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [myRecipes, setMyRecipes] = useState([]);

  useEffect(() => {
    api.get('/recipes').then((res) => {
      setMyRecipes(res.data.filter((r) => r.authorId === user.id));
    });
  }, [user.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const updates = { login, email };
      if (password) updates.password = password;
      await updateProfile(user.id, updates);
      setMessage('Профиль обновлён!');
      setPassword('');
    } catch (err) {
      setError('Ошибка при обновлении: ' + err.message);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 20px', maxWidth: '600px' }}>
      <h1 style={{ marginBottom: '1.5rem', color: '#36251A' }}>Мой профиль</h1>

      <form onSubmit={handleSubmit} style={{
        display: 'flex', flexDirection: 'column', gap: '1rem',
        backgroundColor: '#fff', padding: '1.5rem', borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(54,37,26,0.15)'
      }}>
        {message && <div style={{ color: '#2e7d32', fontWeight: 'bold' }}>{message}</div>}
        {error && <div style={{ color: '#6E1720', fontWeight: 'bold' }}>{error}</div>}

        <label>
          Логин
          <input
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9', marginTop: '0.3rem' }}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9', marginTop: '0.3rem' }}
          />
        </label>

        <label>
          Новый пароль (необязательно)
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Оставьте пустым, чтобы не менять"
            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9', marginTop: '0.3rem' }}
          />
        </label>

        <button type="submit" style={{
          backgroundColor: '#6E1720', color: '#CDBFB4', border: 'none',
          padding: '0.8rem', borderRadius: '6px', fontWeight: 'bold', fontSize: '1rem'
        }}>
          Сохранить изменения
        </button>
      </form>

      <h2 style={{ marginTop: '2rem', color: '#36251A' }}>Мои рецепты</h2>
      {myRecipes.length === 0 ? (
        <p style={{ marginTop: '0.5rem' }}>У вас пока нет рецептов.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {myRecipes.map((r) => (
            <div key={r.id} style={{
              backgroundColor: '#fff', padding: '1rem', borderRadius: '8px',
              borderLeft: '4px solid #6E1720', boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
            }}>
              <h3>{r.title}</h3>
              <p style={{ fontSize: '0.9rem' }}><strong>Ингредиенты:</strong> {r.ingredients}</p>
              <p style={{ fontSize: '0.9rem' }}>{r.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}