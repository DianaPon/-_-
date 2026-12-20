import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login: doLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await doLogin(login, password);
      navigate('/recipes');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '450px', padding: '3rem 20px' }}>
      <h1 style={{ marginBottom: '1.5rem', color: '#36251A' }}>Вход</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {error && <div style={{ color: '#6E1720', fontWeight: 'bold' }}>{error}</div>}
        <input
          type="text"
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          required
          style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
        />
        <button type="submit" style={{
          backgroundColor: '#6E1720',
          color: '#CDBFB4',
          border: 'none',
          padding: '0.8rem',
          borderRadius: '6px',
          fontWeight: 'bold',
          fontSize: '1rem'
        }}>
          Войти
        </button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        Нет аккаунта? <Link to="/register" style={{ color: '#6E1720', fontWeight: 'bold' }}>Зарегистрироваться</Link>
      </p>
    </div>
  );
}