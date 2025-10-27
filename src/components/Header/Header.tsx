import { NavLink } from 'react-router-dom';
import styles from './styles.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { logout as logoutAction } from '../../actions/logout';
import { toggleTheme } from '../../actions/theme';
import type { State, Item } from './types';

interface CartItem extends Item {
    quantity: number;
}

export const Header = () => {
    const dispatch = useDispatch();
    const { login, session, role_id } = useSelector((state: State) => state.user);
    const theme = useSelector((state: State) => state.theme);
    const cartItems = useSelector((state: State) => state.cart as CartItem[]);

    const totalQuantity = cartItems.reduce(
        (sum: number, item: CartItem) => sum + item.quantity,
        0,
    );
    const totalPrice = cartItems
        .reduce((sum, item: CartItem) => sum + item.price * item.quantity, 0)
        .toFixed(2);

    const logout = () => {
        dispatch(logoutAction());
    };

    const handleToggleTheme = () => {
        dispatch(toggleTheme());
    };

    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <div className={styles.left}>
                    {!session ? (
                        <>
                            <NavLink
                                to="/login"
                                className={({ isActive }) =>
                                    isActive ? styles.active : styles.link
                                }
                            >
                                Войти
                            </NavLink>
                            <NavLink
                                to="/register"
                                className={({ isActive }) =>
                                    isActive ? styles.active : styles.link
                                }
                            >
                                Регистрация
                            </NavLink>
                        </>
                    ) : null}
                </div>

                <div className={styles.center}>
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive ? styles.active : styles.link
                        }
                    >
                        Главная
                    </NavLink>
                    <NavLink
                        to="/catalog"
                        className={({ isActive }) =>
                            isActive ? styles.active : styles.link
                        }
                    >
                        Каталог
                    </NavLink>
                    {session && role_id === 0 && (
                        <NavLink
                            to="/admin"
                            className={({ isActive }) =>
                                isActive ? styles.active : styles.link
                            }
                        >
                            Админ
                        </NavLink>
                    )}
                </div>

                <div className={styles.right}>
                    {session && (
                        <NavLink
                            to="/cart"
                            className={({ isActive }) =>
                                `${styles.cartLink} ${
                                    isActive ? styles.active : styles.link
                                }`
                            }
                        >
                            Корзина
                            {totalQuantity > 0 && (
                                <span className={styles.cartBadge}>
                                    {totalQuantity}
                                </span>
                            )}
                            <span className={styles.cartTotal}>
                                {totalPrice} руб.
                            </span>
                        </NavLink>
                    )}
                    {session ? (
                        <div className={styles.userBox}>
                            <span className={styles.userName} title={login}>
                                {login}
                            </span>
                            <button
                                type="button"
                                className={styles.logoutBtn}
                                onClick={logout}
                            >
                                Выйти
                            </button>
                        </div>
                    ) : null}
                    <button
                        onClick={handleToggleTheme}
                        className={styles.themeToggle}
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                </div>
            </nav>
        </header>
    );
};
