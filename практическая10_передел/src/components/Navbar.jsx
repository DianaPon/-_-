import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: '#36251A',
      color: '#CDBFB4',
      padding: '1rem 0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <Link to="/" style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#CDBFB4'
        }}>
          🍳 Кухня
        </Link>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <Link to="/recipes" style={{ color: '#CDBFB4' }}>Рецепты</Link>
          {user ? (
            <>
              <Link to="/profile" style={{ color: '#CDBFB4' }}>Профиль</Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ color: '#6E1720', fontWeight: 'bold' }}>
                  Админка
                </Link>
              )}
              <button onClick={handleLogout} style={{
                backgroundColor: '#6E1720',
                color: '#CDBFB4',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                fontWeight: 'bold'
              }}>
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: '#CDBFB4' }}>Войти</Link>
              <Link to="/register" style={{
                backgroundColor: '#6E1720',
                color: '#CDBFB4',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                fontWeight: 'bold'
              }}>
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}