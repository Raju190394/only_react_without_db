import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const savedCategories = localStorage.getItem('categories');
        const savedProducts = localStorage.getItem('products');

        if (savedCategories) {
            setCategories(JSON.parse(savedCategories));
        } else {
            const initialCategories = [
                { id: '1', name: 'Electronics', description: 'Gadgets and devices' },
                { id: '2', name: 'Furniture', description: 'Home and office furniture' },
                { id: '3', name: 'Clothing', description: 'Modern apparel' }
            ];
            setCategories(initialCategories);
            localStorage.setItem('categories', JSON.stringify(initialCategories));
        }

        if (savedProducts) {
            setProducts(JSON.parse(savedProducts));
        } else {
            const initialProducts = [
                {
                    id: '1',
                    title: 'Wireless Headphones',
                    categoryId: '1',
                    price: 99.99,
                    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
                    description: 'High quality wireless noise cancelling headphones'
                },
                {
                    id: '2',
                    title: 'Ergonomic Chair',
                    categoryId: '2',
                    price: 199.99,
                    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&q=80',
                    description: 'Comfortable office chair for long working hours'
                }
            ];
            setProducts(initialProducts);
            localStorage.setItem('products', JSON.stringify(initialProducts));
        }
    }, []);

    // Category CRUD
    const addCategory = (category) => {
        const newCategories = [...categories, { ...category, id: Date.now().toString() }];
        setCategories(newCategories);
        localStorage.setItem('categories', JSON.stringify(newCategories));
    };

    const updateCategory = (id, updatedCategory) => {
        const newCategories = categories.map(cat => cat.id === id ? { ...updatedCategory, id } : cat);
        setCategories(newCategories);
        localStorage.setItem('categories', JSON.stringify(newCategories));
    };

    const deleteCategory = (id) => {
        const newCategories = categories.filter(cat => cat.id !== id);
        setCategories(newCategories);
        localStorage.setItem('categories', JSON.stringify(newCategories));
    };

    // Product CRUD
    const addProduct = (product) => {
        const newProducts = [...products, { ...product, id: Date.now().toString() }];
        setProducts(newProducts);
        localStorage.setItem('products', JSON.stringify(newProducts));
    };

    const updateProduct = (id, updatedProduct) => {
        const newProducts = products.map(prod => prod.id === id ? { ...updatedProduct, id } : prod);
        setProducts(newProducts);
        localStorage.setItem('products', JSON.stringify(newProducts));
    };

    const deleteProduct = (id) => {
        const newProducts = products.filter(prod => prod.id !== id);
        setProducts(newProducts);
        localStorage.setItem('products', JSON.stringify(newProducts));
    };

    return (
        <DataContext.Provider value={{
            categories, addCategory, updateCategory, deleteCategory,
            products, addProduct, updateProduct, deleteProduct
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
