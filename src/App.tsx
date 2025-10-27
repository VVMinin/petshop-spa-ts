import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from './actions/set-user';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { Register } from './pages/Reg/Reg';
import { HomePage } from './pages/HomePage/HomePage';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { Auth } from './pages/Auth/Auth';
import { ProductPage } from './pages/ProductPage/ProductPage';
import { CartPage } from './pages/CartPage/CartPage';
import { AdminPanel } from './pages/AdminPanel/AdminPanel';
import type { State, User } from './components/Header/types';

export const App = () => {
    const dispatch = useDispatch();
    const { session, role_id } = useSelector((state: State) => state.user);
    const theme = useSelector((state: State) => state.theme);

    useEffect(() => {
        try {
            const storedSession = localStorage.getItem('session');
            const userStr = localStorage.getItem('user');
            if (storedSession && userStr) {
                const user: Omit<User, 'id' | 'session'> = JSON.parse(userStr);
                dispatch(
                    setUser({
                        login: user.login,
                        role_id: user.role_id,
                        session: storedSession,
                    }),
                );
            }
        } catch {}
    }, [dispatch]);

    useEffect(() => {
        document.body.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    return (
        <div>
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route
                    path="/login"
                    element={session ? <Navigate to="/" /> : <Auth />}
                />
                <Route
                    path="/register"
                    element={session ? <Navigate to="/" /> : <Register />}
                />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route
                    path="/cart"
                    element={session ? <CartPage /> : <Navigate to="/login" />}
                />
                <Route
                    path="/admin"
                    element={
                        role_id === 0 ? <AdminPanel /> : <Navigate to="/" />
                    }
                />
            </Routes>
        </div>
    );
};
