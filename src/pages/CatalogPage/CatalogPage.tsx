import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../actions/cart';
import styles from './styles.module.css';
import { server } from '../../bff/server';
import type { Item, User } from '../../components/Header/types';

const ITEMS_PER_PAGE = 4;

interface CartItem extends Item {
    quantity: number;
    id:string;
}

interface RootState {
    cart: CartItem[];
    user: User;
}

export const CatalogPage = () => {
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState('asc');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(
        null,
    );
    const [products, setProducts] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const dispatch = useDispatch();
    const cartItems = useSelector((state: RootState) => state.cart);
    const { session } = useSelector((state: RootState) => state.user);

    const cartItemsMap = useMemo(() => {
        return cartItems.reduce(
            (acc, item: CartItem) => {
                acc[item.id] = item;
                return acc;
            },
            {} as Record<number, CartItem>,
        );
    }, [cartItems]);

    useEffect(() => {
        server
            .getProducts()
            .then(setProducts)
            .catch(() => alert('Ошибка загрузки товаров'))
            .finally(() => setLoading(false));
    }, []);

    const handleAddToCart = (product: Item) => {
        dispatch(addToCart(product));
    };

    const categories = useMemo(() => {
        const unique = [...new Set(products.map((p) => p.category))];
        return unique;
    }, [products]);

    const filteredProducts = useMemo(() => {
        let result = products;
        if (query) {
            result = result.filter((p) =>
                p.name.toLowerCase().includes(query.toLowerCase()),
            );
        }
        if (selectedCategory) {
            result = result.filter((p) => p.category === selectedCategory);
        }
        result = [...result].sort((a, b) =>
            sort === 'asc' ? a.price - b.price : b.price - a.price,
        );
        return result;
    }, [products, query, selectedCategory, sort]);

    useEffect(() => {
        setCurrentPage(1);
    }, [query, selectedCategory, sort]);

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredProducts.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE,
        );
    }, [filteredProducts, currentPage]);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    if (loading) return <div>Загрузка...</div>;

    return (
        <div className={styles.page}>
            <div className={styles.searchCard}>
                <input
                    className={styles.searchInput}
                    type="text"
                    placeholder="Поиск по каталогу товаров"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            <div className={styles.layout}>
                <aside className={styles.categories}>
                    <h3 className={styles.blockTitle}>Категории</h3>
                    <ul className={styles.catList}>
                        <li>
                            <button
                                className={
                                    !selectedCategory
                                        ? styles.catBtnActive
                                        : styles.catBtn
                                }
                                onClick={() => setSelectedCategory(null)}
                            >
                                Все
                            </button>
                        </li>
                        {categories.map((cat) => (
                            <li key={cat}>
                                <button
                                    className={
                                        selectedCategory === cat
                                            ? styles.catBtnActive
                                            : styles.catBtn
                                    }
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat}
                                </button>
                            </li>
                        ))}
                    </ul>
                </aside>

                <main className={styles.content}>
                    <div className={styles.sortRow}>
                        <label className={styles.sortLabel} htmlFor="sort">
                            Сортировка по стоимости:
                        </label>
                        <select
                            id="sort"
                            className={styles.sortSelect}
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="asc">По возрастанию</option>
                            <option value="desc">По убыванию</option>
                        </select>
                    </div>
                    <div className={styles.list}>
                        {paginatedProducts.length === 0 ? (
                            <div className={styles.empty}>Товары не найдены</div>
                        ) : (
                            paginatedProducts.map((product) => {
                                const itemInCart = cartItemsMap[product.id];
                                return (
                                    <div
                                        key={product.id}
                                        className={styles.productCard}
                                    >
                                        <img
                                            src={product.image_url}
                                            alt={product.name}
                                            width="100"
                                            height="100"
                                        />
                                        <div className={styles.productInfo}>
                                            <div className={styles.productTitle}>
                                                {product.name}
                                            </div>
                                            <div className={styles.productMeta}>
                                                <span className={styles.badge}>
                                                    {product.category}
                                                </span>
                                                <span className={styles.price}>
                                                    {product.price} руб.
                                                </span>
                                            </div>
                                        </div>
                                        <div className={styles.productActions}>
                                            <Link
                                                to={`/product/${product.id}`}
                                                className={styles.link}
                                            >
                                                Открыть
                                            </Link>
                                            {session && (
                                                <>
                                                    <button
                                                        onClick={() =>
                                                            handleAddToCart(
                                                                product,
                                                            )
                                                        }
                                                        className={
                                                            styles.addToCartBtn
                                                        }
                                                    >
                                                        В корзину
                                                    </button>
                                                    {itemInCart && (
                                                        <span
                                                            className={
                                                                styles.quantityInCart
                                                            }
                                                        >
                                                            x
                                                            {itemInCart.quantity}
                                                        </span>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {totalPages > 1 && (
                        <div className={styles.pagination}>
                            <button
                                onClick={() =>
                                    handlePageChange(currentPage - 1)
                                }
                                disabled={currentPage === 1}
                            >
                                Назад
                            </button>
                            {[...Array(totalPages).keys()].map((num) => (
                                <button
                                    key={num + 1}
                                    onClick={() => handlePageChange(num + 1)}
                                    className={
                                        currentPage === num + 1
                                            ? styles.activePage
                                            : ''
                                    }
                                >
                                    {num + 1}
                                </button>
                            ))}
                            <button
                                onClick={() =>
                                    handlePageChange(currentPage + 1)
                                }
                                disabled={currentPage === totalPages}
                            >
                                Вперед
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};
