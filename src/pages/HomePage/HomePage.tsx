import { Link } from 'react-router-dom';
import styles from './styles.module.css';

export const HomePage = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Добро пожаловать в PetShop!</h1>
        <p className={styles.subtitle}>Найдите все лучшее для ваших любимых питомцев.</p>
        <Link to="/catalog" className={styles.ctaButton}>
          Перейти в каталог
        </Link>
      </div>
    </div>
  );
};
