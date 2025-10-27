import React, { useEffect, useState, useMemo } from 'react';
import { useForm, type SubmitHandler, type Resolver } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import type { Item } from '../../components/Header/types';
import { server } from '../../bff/server';
import styles from './styles.module.css';
import type { InferType } from 'yup';

const schema = yup.object({
    name: yup.string().required('Название обязательно'),
    image_url: yup.string().required('Изображение обязательно'),
    description: yup.string().required('Описание обязательно'),
    price: yup
        .number()
        .typeError('Цена должна быть числом')
        .positive('Цена должна быть положительной')
        .required('Цена обязательна'),
    category: yup.string().required('Категория обязательна'),
    newCategory: yup.string().when('category', {
        is: 'new',
        then: (schema) => schema.required('Укажите название новой категории'),
        otherwise: (schema) => schema.optional(),
    }),
});

type FormData = InferType<typeof schema>;

export const AdminPanel: React.FC = () => {
    const [products, setProducts] = useState<Item[]>([]);
    const [editingId, setEditingId] = useState<string>('');
    const [filterCategory, setFilterCategory] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({ resolver: yupResolver(schema) as Resolver<FormData> });
    const selectedCategoryInForm = watch('category');

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = (): void => {
        server.getProducts().then(setProducts);
    };

    const categories = useMemo(() => {
        return [...new Set(products.map((p) => p.category))];
    }, [products]);

    const filteredProducts = useMemo(() => {
        if (!filterCategory) {
            return products;
        }
        return products.filter((p) => p.category === filterCategory);
    }, [products, filterCategory]);

    const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>): void => {
        if (e.target.files && e.target.files.length > 0) {
            const reader = new FileReader();
            reader.onload = () => {
                setValue('image_url', reader.result?.toString() || '', {
                    shouldValidate: true,
                });
            };
            reader.onerror = (error) => {
                console.error('FileReader error:', error);
            };
            reader.readAsDataURL(e.target.files[0]);
            e.target.value = '';
        }
    };

    const resetForm = (): void => {
        reset({
            name: '',
            image_url: '',
            description: '',
            price: undefined,
            category: '',
            newCategory: '',
        });
        setEditingId('');
    };

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            const { newCategory, ...productData } = data;
            const category =
                data.category === 'new' && newCategory ? newCategory : data.category;
            const payload: Omit<Item, 'id'> = { ...productData, price: data.price, category: category || '' };

            if (editingId) {
                await server.updateProduct(editingId, payload);
            } else {
                await server.addProduct(payload);
            }
            resetForm();
            loadProducts();
        } catch (error) {
            alert(`Ошибка при сохранении товара: ${(error as Error).message}`);
        }
    };

    const handleEdit = (product: Item): void => {
        reset(product);
        setEditingId(product.id);
        window.scrollTo(0, 0);
    };

    const handleDelete = async (id: string): Promise<void> => {
        if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
            await server.deleteProduct(id);
            loadProducts();
        }
    };

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Админ-панель</h1>

            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.formRow}>
                    <input
                        placeholder="Название"
                        {...register('name')}
                        className={styles.input}
                    />
                    {errors.name && (
                        <span className={styles.error}>
                            {errors.name.message}
                        </span>
                    )}
                </div>

                <div className={styles.formRow}>
                    <label
                        htmlFor="file-upload"
                        className={styles.fileSelectLabel}
                    >
                        Выбрать файл
                    </label>
                    <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        onChange={onSelectFile}
                        className={styles.hiddenFileInput}
                    />
                    {watch('image_url') && (
                        <img
                            src={watch('image_url')}
                            alt="Preview"
                            className={styles.previewImage}
                        />
                    )}
                    <input type="hidden" {...register('image_url')} />
                    {errors.image_url && (
                        <span className={styles.error}>
                            {errors.image_url.message}
                        </span>
                    )}
                </div>

                <div className={styles.formRow}>
                    <textarea
                        placeholder="Описание"
                        {...register('description')}
                        className={styles.textarea}
                    />
                    {errors.description && (
                        <span className={styles.error}>
                            {errors.description.message}
                        </span>
                    )}
                </div>
                <div className={styles.formRow}>
                    <input
                        type="number"
                        min="0"
                        placeholder="Цена"
                        {...register('price')}
                        className={styles.input}
                    />
                    {errors.price && (
                        <span className={styles.error}>
                            {errors.price.message}
                        </span>
                    )}
                </div>
                <div className={styles.formRow}>
                    <select {...register('category')} className={styles.select}>
                        <option value="">Выберите категорию</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                        <option value="new">-- Создать новую --</option>
                    </select>
                    {errors.category && (
                        <span className={styles.error}>
                            {errors.category.message}
                        </span>
                    )}
                </div>

                {selectedCategoryInForm === 'new' && (
                    <div className={styles.formRow}>
                        <input
                            placeholder="Новая категория"
                            {...register('newCategory')}
                            className={styles.input}
                        />
                        {errors.newCategory && (
                            <span className={styles.error}>
                                {errors.newCategory.message}
                            </span>
                        )}
                    </div>
                )}

                <button type="submit" className={styles.submitBtn}>
                    {editingId ? 'Сохранить' : 'Добавить'}
                </button>
                {editingId && (
                    <button
                        type="button"
                        className={styles.cancelBtn}
                        onClick={resetForm}
                    >
                        Отмена
                    </button>
                )}
            </form>

            <div className={styles.filterContainer}>
                <label htmlFor="category-filter" className={styles.label}>
                    Фильтр по категории:
                </label>
                <select
                    id="category-filter"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className={styles.select}
                >
                    <option value="">Все категории</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Изображение</th>
                        <th>Название</th>
                        <th>Цена</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredProducts.map((p) => (
                        <tr key={p.id}>
                            <td>
                                <img
                                    src={p.image_url}
                                    alt={p.name}
                                    className={styles.tableImage}
                                />
                            </td>
                            <td>{p.name}</td>
                            <td>{p.price} руб.</td>
                            <td>
                                <button
                                    className={styles.editBtn}
                                    onClick={() => handleEdit(p)}
                                >
                                    Ред.
                                </button>
                                <button
                                    className={styles.deleteBtn}
                                    onClick={() => handleDelete(p.id)}
                                >
                                    Удал.
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
