
import { useSelector, useDispatch } from 'react-redux';
import {
    removeFromCart,
    updateQuantity,
    clearCart,
} from '../../actions/cart';
import styles from './styles.module.css';
import type { Item } from '../../components/Header/types';

interface CartItem extends Item {
    quantity: number;
    image_url: string;

}

interface RootState {
    cart: CartItem[];
}

export const CartPage = () => {
    const cartItems = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch();

    const handleRemoveFromCart = (productId: string) => {
        dispatch(removeFromCart(productId));
    };

    const handleUpdateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) return;
        dispatch(updateQuantity(productId, quantity));
    };

    const handleClearCart = () => {
        if (
            window.confirm(
                'Вы уверены, что хотите полностью очистить корзину?',
            )
        ) {
            dispatch(clearCart());
        }
    };

    const totalQuantity = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0,
    );
    const totalPrice = cartItems
        .reduce((sum, item) => sum + item.price * item.quantity, 0)
        .toFixed(2);

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Корзина</h1>
            {cartItems.length === 0 ? (
                <div className={styles.emptyCart}>
                    <p>Ваша корзина пуста.</p>
                </div>
            ) : (
                <div className={styles.layout}>
                    <div className={styles.cartItems}>
                        {cartItems.map((item: CartItem) => (
                            <div key={item.id} className={styles.cartItem}>
                                <img
                                    src={item.image_url}
                                    alt={item.name}
                                    className={styles.itemImage}
                                />
                                <div className={styles.itemDetails}>
                                    <h3 className={styles.itemName}>
                                        {item.name}
                                    </h3>
                                    <p className={styles.itemPrice}>
                                        {item.price} руб.
                                    </p>
                                </div>
                                <div className={styles.itemActions}>
                                    <input
                                        type="number"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            handleUpdateQuantity(
                                                item.id,
                                                parseInt(e.target.value),
                                            )
                                        }
                                        className={styles.quantityInput}
                                    />
                                    <button
                                        onClick={() =>
                                            handleRemoveFromCart(item.id)
                                        }
                                        className={styles.removeBtn}
                                    >
                                        Удалить
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.summary}>
                        <h2 className={styles.summaryTitle}>Сводка по заказу</h2>
                        <div className={styles.summaryRow}>
                            <span>Товаров ({totalQuantity} шт.)</span>
                            <span>{totalPrice} руб.</span>
                        </div>
                        <div className={styles.summaryActions}>
                            <button
                                className={styles.checkoutBtn}
                                onClick={() => alert('Переход к оплате!')}
                            >
                                Перейти к оплате
                            </button>
                            <button
                                className={styles.clearBtn}
                                onClick={handleClearCart}
                            >
                                Очистить корзину
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
