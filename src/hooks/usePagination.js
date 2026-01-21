import { useState, useMemo, useCallback } from 'react';

const ITEMS_PER_PAGE = 20;

/**
 * Custom hook for paginating any array of items
 * @param {Array} items - Array to paginate
 * @param {number} itemsPerPage - Items per page (default: 20)
 */
export function usePagination(items, itemsPerPage = ITEMS_PER_PAGE) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(items.length / itemsPerPage);

    const paginatedItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return items.slice(start, start + itemsPerPage);
    }, [items, currentPage, itemsPerPage]);

    const goToPage = useCallback((page) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
        window.scrollTo({ top: 300, behavior: 'smooth' });
    }, [totalPages]);

    const nextPage = useCallback(() => goToPage(currentPage + 1), [currentPage, goToPage]);
    const prevPage = useCallback(() => goToPage(currentPage - 1), [currentPage, goToPage]);

    return {
        currentPage,
        totalPages,
        paginatedItems,
        goToPage,
        nextPage,
        prevPage,
        hasNext: currentPage < totalPages,
        hasPrev: currentPage > 1
    };
}
