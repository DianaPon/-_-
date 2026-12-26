import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="container" style={{ padding: '3rem 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#36251A' }}>
        🍽️ Рецепты по ингредиентам
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#6E1720' }}>
        Найдите идеальное блюдо из того, что есть у вас дома
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/recipes" style={{
          backgroundColor: '#6E1720',
          color: '#CDBFB4',
          padding: '1rem 2rem',
          borderRadius: '8px',
          fontWeight: 'bold',
          fontSize: '1.1rem'
        }}>
          Посмотреть рецепты
        </Link>
        {!user && (
          <Link to="/register" style={{
            backgroundColor: '#36251A',
            color: '#CDBFB4',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            Создать аккаунт
          </Link>
        )}
      </div>
    </div>
  );
}