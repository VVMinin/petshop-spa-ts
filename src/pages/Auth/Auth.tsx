import styles from './styles.module.css';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { setUser } from '../../actions/set-user';
import { server } from '../../bff/server';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../components/Header/types';
import type { InferType } from 'yup';

const schema = yup.object({
    login: yup.string().required('Введите логин'),
    password: yup.string().required('Введите пароль'),
});

type FormData = InferType<typeof schema>;

export const Auth = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({ resolver: yupResolver(schema), mode: 'onBlur' });

    const onSubmit: SubmitHandler<FormData> = async (values) => {
        try {
            const user: User = await server.login({
                login: values.login,
                password: values.password,
            });

            dispatch(
                setUser({
                    role_id: user.role_id,
                    login: user.login,
                    session: user.session,
                }),
            );
            navigate('/');
        } catch (e) {
            alert((e as Error).message || 'Ошибка авторизации');
        }
    };

    return (
        <div className={styles.login}>
            <h2>Авторизация</h2>
            <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="text"
                    className={styles.loginInput}
                    placeholder="Введите логин"
                    {...register('login')}
                />
                {errors.login && (
                    <div className={styles.error}>{errors.login.message}</div>
                )}

                <input
                    type="password"
                    className={styles.loginInput}
                    placeholder="Введите пароль"
                    {...register('password')}
                />
                {errors.password && (
                    <div className={styles.error}>{errors.password.message}</div>
                )}

                <button
                    className={styles.subButton}
                    type="submit"
                    disabled={isSubmitting}
                >
                    Войти
                </button>
            </form>
        </div>
    );
};
