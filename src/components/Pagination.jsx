import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (totalPages <= 1) return null;

    return (
        <div style={{
            padding: '1rem 1.5rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#fff'
        }}>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                Showing <span style={{ fontWeight: '600', color: '#0f172a' }}>{(currentPage - 1) * itemsPerPage + 1}</span> to <span style={{ fontWeight: '600', color: '#0f172a' }}>{Math.min(currentPage * itemsPerPage, totalItems)}</span> of <span style={{ fontWeight: '600', color: '#0f172a' }}>{totalItems}</span> results
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    style={{
                        padding: '0.4rem',
                        background: '#fff',
                        border: '1px solid var(--border)',
                        borderRadius: '6px',
                        color: currentPage === 1 ? '#cbd5e1' : '#475569',
                        cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <ChevronLeft size={16} />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i + 1}
                        onClick={() => onPageChange(i + 1)}
                        style={{
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            borderRadius: '6px',
                            border: '1px solid',
                            borderColor: currentPage === i + 1 ? 'var(--primary)' : 'var(--border)',
                            background: currentPage === i + 1 ? 'var(--primary)' : '#fff',
                            color: currentPage === i + 1 ? '#fff' : '#475569',
                            cursor: 'pointer'
                        }}
                    >
                        {i + 1}
                    </button>
                ))}
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    style={{
                        padding: '0.4rem',
                        background: '#fff',
                        border: '1px solid var(--border)',
                        borderRadius: '6px',
                        color: currentPage === totalPages ? '#cbd5e1' : '#475569',
                        cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
};

export default Pagination;
