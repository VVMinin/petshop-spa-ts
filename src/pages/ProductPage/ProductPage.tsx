import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../actions/cart';
import { server } from '../../bff/server';
import styles from './styles.module.css';
import type { Item } from '../../components/Header/types';

export const ProductPage = () => {
    const { id } = useParams<{ id: string  }>();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Item | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      if (id != null) {
        server
          .getProduct(id)
          .then(setProduct)
          .catch(() => alert('Товар не найден'))
          .finally(() => setLoading(false));
      }
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            dispatch(addToCart({ ...product, quantity: 1 }));
            navigate('/cart');
        }
    };

    if (loading) return <div>Загрузка...</div>;
    if (!product) return <div>Товар не найден</div>;

    return (
        <div className={styles.page}>
            <img src={product.image_url} alt={product.name} width="200" />
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <span>{product.price} руб.</span>
            <span>Категория: {product.category}</span>
            <button onClick={handleAddToCart}>Добавить в корзину</button>
        </div>
    );
};
