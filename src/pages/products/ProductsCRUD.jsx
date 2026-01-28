import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, ShoppingBag, DollarSign, Image as ImageIcon, Search, Upload } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Pagination from '../../components/Pagination';

const ProductsCRUD = () => {
    const { products, categories, addProduct, updateProduct, deleteProduct } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({
        title: '',
        categoryId: '',
        price: '',
        image: '',
        description: ''
    });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const filteredProducts = products.filter(prod => {
        const category = categories.find(c => c.id === prod.categoryId);
        return (
            prod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (category && category.name.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    });

    // Calculate pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

    // FIX: If current page is empty after deletion, go to previous page
    if (currentPage > 1 && currentItems.length === 0 && filteredProducts.length > 0) {
        setCurrentPage(currentPage - 1);
    }

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setCurrentProduct({ ...currentProduct, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = { ...currentProduct, price: parseFloat(currentProduct.price) };
        if (editingId) {
            updateProduct(editingId, data);
        } else {
            addProduct(data);
        }
        handleClose();
    };

    const handleEdit = (prod) => {
        setEditingId(prod.id);
        setCurrentProduct({ ...prod });
        setIsModalOpen(true);
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setEditingId(null);
        setCurrentProduct({ title: '', categoryId: '', price: '', image: '', description: '' });
    };

    return (
        <>
            <div className="animate page-wrapper">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>Products</h1>
                        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Manage your inventory, pricing and category assignments.</p>
                    </div>
                    <button className="btn-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={() => setIsModalOpen(true)}>
                        <Plus size={18} />
                        Add Product
                    </button>
                </header>

                <div className="data-table-container">
                    <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', background: '#fff' }}>
                        <div style={{ position: 'relative', maxWidth: '320px' }}>
                            <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                style={{ paddingLeft: '2.5rem', width: '100%', fontSize: '0.875rem' }}
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>
                    </div>
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th style={{ textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.map((prod) => {
                                    const category = categories.find(c => c.id === prod.categoryId);
                                    return (
                                        <tr key={prod.id}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                                                    <img src={prod.image || 'https://via.placeholder.com/40'} alt="" style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover', border: '1px solid var(--border)' }} />
                                                    <div style={{ fontWeight: '500' }}>{prod.title}</div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="badge badge-primary">{category ? category.name : 'Uncategorized'}</span>
                                            </td>
                                            <td style={{ fontWeight: '600', color: '#0f172a' }}>${prod.price}</td>
                                            <td style={{ textAlign: 'right' }}>
                                                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                    <button onClick={() => handleEdit(prod)} style={{ background: '#f1f5f9', color: '#475569', padding: '0.4rem', borderRadius: '4px' }}>
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button onClick={() => deleteProduct(prod.id)} style={{ background: '#fef2f2', color: '#e11d48', padding: '0.4rem', borderRadius: '4px' }}>
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {currentItems.length === 0 && (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>No products found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <Pagination
                        totalItems={filteredProducts.length}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: '650px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
                            <button onClick={handleClose} style={{ background: 'transparent', color: '#94a3b8' }}><X size={20} /></button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <div className="form-group">
                                        <label>Product Title</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            placeholder="e.g., Wireless Mouse"
                                            style={{ paddingLeft: '1rem' }}
                                            value={currentProduct.title}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, title: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        className="input-field"
                                        style={{ paddingLeft: '1rem', width: '100%' }}
                                        value={currentProduct.categoryId}
                                        onChange={(e) => setCurrentProduct({ ...currentProduct, categoryId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Price ($)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className="input-field"
                                        style={{ paddingLeft: '1rem' }}
                                        placeholder="0.00"
                                        value={currentProduct.price}
                                        onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })}
                                        required
                                    />
                                </div>

                                <div style={{ gridColumn: 'span 2' }}>
                                    <div className="form-group">
                                        <label>Product Image</label>
                                        <div style={{
                                            border: '2px dashed var(--border)',
                                            borderRadius: '8px',
                                            padding: '1.5rem',
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            transition: 'var(--transition)'
                                        }}
                                            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                                            onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                                        >
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                style={{
                                                    position: 'absolute',
                                                    inset: 0,
                                                    opacity: 0,
                                                    cursor: 'pointer'
                                                }}
                                            />
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                                <Upload size={24} style={{ color: '#94a3b8' }} />
                                                <div style={{ fontSize: '0.875rem', fontWeight: '500', color: '#475569' }}>
                                                    {currentProduct.image ? 'Change Image' : 'Click to upload image'}
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>PNG, JPG up to 5MB</div>
                                            </div>
                                        </div>

                                        {currentProduct.image && (
                                            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', background: '#f8fafc', borderRadius: '6px', border: '1px solid var(--border)' }}>
                                                <img src={currentProduct.image} alt="Preview" style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#0f172a' }}>Image Preview</div>
                                                    <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Selected successfully</div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => setCurrentProduct({ ...currentProduct, image: '' })}
                                                    style={{ background: 'none', color: '#e11d48', fontSize: '0.75rem', fontWeight: '600' }}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div style={{ gridColumn: 'span 2' }}>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label>Description (Optional)</label>
                                        <textarea
                                            className="input-field"
                                            rows="3"
                                            placeholder="Enter product description..."
                                            style={{ paddingLeft: '1rem' }}
                                            value={currentProduct.description}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div style={{ gridColumn: 'span 2', marginTop: '1rem' }}>
                                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                                        {editingId ? 'Save Changes' : 'Create Product'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductsCRUD;
