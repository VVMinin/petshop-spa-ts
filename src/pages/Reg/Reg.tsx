import styles from './styles.module.css';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { setUser } from '../../actions/set-user';
import { server } from '../../bff/server';
import type { User } from '../../components/Header/types';
import type { InferType } from 'yup';

const schema = yup.object({
    login: yup.string().required('Введите логин').min(3, 'Не менее 3 символов'),
    password: yup
        .string()
        .required('Введите пароль')
        .min(6, 'Не менее 6 символов'),
    confirm: yup
        .string()
        .oneOf([yup.ref('password')], 'Пароли не совпадают')
        .required('Повторите пароль'),
});

type FormData = InferType<typeof schema>;

export const Register = () => {
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({ resolver: yupResolver(schema), mode: 'onBlur' });

    const onSubmit: SubmitHandler<FormData> = async (values) => {
        try {
            await server.Auth({
                login: values.login,
                password: values.password,
            });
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
        } catch (e) {
            alert((e as Error).message || 'Ошибка авторизации');
        }
    };

    return (
        <div className={styles.registration}>
            <h2>Регистрация</h2>
            <form className={styles.regForm} onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="text"
                    className={styles.regInput}
                    placeholder="Введите логин"
                    {...register('login')}
                />
                {errors.login && (
                    <div className={styles.error}>{errors.login.message}</div>
                )}

                <input
                    type="password"
                    className={styles.regInput}
                    placeholder="Придумайте пароль"
                    {...register('password')}
                />
                {errors.password && (
                    <div className={styles.error}>{errors.password.message}</div>
                )}

                <input
                    type="password"
                    className={styles.regInput}
                    placeholder="Повторите пароль"
                    {...register('confirm')}
                />
                {errors.confirm && (
                    <div className={styles.error}>{errors.confirm.message}</div>
                )}

                <button
                    className={styles.subButton}
                    type="submit"
                    disabled={isSubmitting}
                >
                    Регистрация
                </button>
            </form>
        </div>
    );
};
