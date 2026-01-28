import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, ListTree, Search } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Pagination from '../../components/Pagination';

const MasterCRUD = () => {
    const { categories, addCategory, updateCategory, deleteCategory } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentCategory, setCurrentCategory] = useState({ name: '', description: '' });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const filteredCategories = categories.filter(cat =>
        cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Calculate pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredCategories.slice(indexOfFirstItem, indexOfLastItem);

    // FIX: If current page is empty after deletion, go to previous page
    if (currentPage > 1 && currentItems.length === 0 && filteredCategories.length > 0) {
        setCurrentPage(currentPage - 1);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateCategory(editingId, currentCategory);
        } else {
            addCategory(currentCategory);
        }
        handleClose();
    };

    const handleEdit = (cat) => {
        setEditingId(cat.id);
        setCurrentCategory({ name: cat.name, description: cat.description });
        setIsModalOpen(true);
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setEditingId(null);
        setCurrentCategory({ name: '', description: '' });
    };

    return (
        <>
            <div className="animate page-wrapper">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>Categories</h1>
                        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Global classification system for all inventory items.</p>
                    </div>
                    <button className="btn-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={() => setIsModalOpen(true)}>
                        <Plus size={18} />
                        Add Category
                    </button>
                </header>

                <div className="data-table-container">
                    <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', background: '#fff' }}>
                        <div style={{ position: 'relative', maxWidth: '320px' }}>
                            <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                            <input
                                type="text"
                                placeholder="Search categories..."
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
                                    <th>Category Name</th>
                                    <th>Description</th>
                                    <th style={{ textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.map((cat) => (
                                    <tr key={cat.id}>
                                        <td style={{ fontWeight: '600', color: '#0f172a' }}>{cat.name}</td>
                                        <td style={{ color: '#64748b' }}>{cat.description}</td>
                                        <td style={{ textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                <button onClick={() => handleEdit(cat)} style={{ background: '#f1f5f9', color: '#475569', padding: '0.4rem', borderRadius: '4px' }}>
                                                    <Edit2 size={16} />
                                                </button>
                                                <button onClick={() => deleteCategory(cat.id)} style={{ background: '#fef2f2', color: '#e11d48', padding: '0.4rem', borderRadius: '4px' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {currentItems.length === 0 && (
                                    <tr>
                                        <td colSpan="3" style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>No categories found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <Pagination
                        totalItems={filteredCategories.length}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: '500px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{editingId ? 'Update Category' : 'New Category'}</h2>
                            <button onClick={handleClose} style={{ background: 'transparent', color: '#94a3b8' }}><X size={20} /></button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Category Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g., Electronics or Food"
                                    style={{ paddingLeft: '1rem' }}
                                    value={currentCategory.name}
                                    onChange={(e) => setCurrentCategory({ ...currentCategory, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    className="input-field"
                                    rows="4"
                                    placeholder="Provide a brief description of the items in this category..."
                                    style={{ paddingLeft: '1rem' }}
                                    value={currentCategory.description}
                                    onChange={(e) => setCurrentCategory({ ...currentCategory, description: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ marginTop: '2rem' }}>
                                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                                    {editingId ? 'Update Category' : 'Create Category'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default MasterCRUD;
