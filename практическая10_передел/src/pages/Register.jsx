import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [login, setLogin] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (password !== confirm) {
      setError('Пароли не совпадают');
      return;
    }
    try {
      await register(login, email, password);
      setSuccess('Регистрация успешна! Теперь вы можете войти.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '450px', padding: '3rem 20px' }}>
      <h1 style={{ marginBottom: '1.5rem', color: '#36251A' }}>Регистрация</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {error && <div style={{ color: '#6E1720', fontWeight: 'bold' }}>{error}</div>}
        {success && <div style={{ color: '#36251A', fontWeight: 'bold' }}>{success}</div>}
        <input
          type="text"
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          required
          style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #B0AFA9' }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
        <input
          type="password"
          placeholder="Подтвердите пароль"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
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
          Зарегистрироваться
        </button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        Уже есть аккаунт? <Link to="/login" style={{ color: '#6E1720', fontWeight: 'bold' }}>Войти</Link>
      </p>
    </div>
  );
}