import { useTodos } from '../context/TodoContext';
import { usePagination } from '../hooks/usePagination';
import StatsCard from '../components/StatsCard';
import TodoTable from '../components/TodoTable';
import ThemeToggle from '../components/ThemeToggle';
import './HomePage.css';

function HomePage() {
    const { todos, userMap, stats, loading, error } = useTodos();
    const { currentPage, totalPages, paginatedItems, goToPage, hasNext, hasPrev } = usePagination(todos);

    if (error) {
        return (
            <div className="home-page">
                <div className="container">
                    <div className="error-message">
                        <h2>Something went wrong</h2>
                        <p>{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="home-page">
            <div className="container">
                {/* Header */}
                <header className="home-header fade-in">
                    <div className="home-header__top">
                        <div className="home-header__content">
                            <span className="home-header__icon">🖼️</span>
                            <h1 className="home-header__title">The Tasks</h1>
                        </div>
                        <ThemeToggle />
                    </div>
                    <p className="home-header__subtitle">
                        Do your tasks dude
                    </p>
                </header>

                {/* Stats Section */}
                <section className="stats-section">
                    {[
                        { label: 'Total Tasks', value: stats.total, variant: 'total', icon: '📋' },
                        { label: 'Completed', value: stats.completed, variant: 'completed', icon: '✓' },
                        { label: 'Pending', value: stats.pending, variant: 'pending', icon: '○' }
                    ].map((stat) => (
                        <StatsCard
                            key={stat.variant}
                            label={stat.label}
                            value={loading ? '—' : stat.value}
                            variant={stat.variant}
                            icon={stat.icon}
                        />
                    ))}
                </section>

                {/* Todo Table */}
                <section className="table-section">
                    <TodoTable todos={paginatedItems} userMap={userMap} loading={loading} />

                    {/* Pagination */}
                    {!loading && totalPages > 1 && (
                        <div className="pagination fade-in">
                            <button
                                className="pagination__btn"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={!hasPrev}
                            >
                                ←
                            </button>

                            <div className="pagination__pages">
                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                    let pageNum;
                                    if (totalPages <= 5) {
                                        pageNum = i + 1;
                                    } else if (currentPage <= 3) {
                                        pageNum = i + 1;
                                    } else if (currentPage >= totalPages - 2) {
                                        pageNum = totalPages - 4 + i;
                                    } else {
                                        pageNum = currentPage - 2 + i;
                                    }

                                    return (
                                        <button
                                            key={pageNum}
                                            className={`pagination__page ${currentPage === pageNum ? 'pagination__page--active' : ''}`}
                                            onClick={() => goToPage(pageNum)}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                            </div>

                            <button
                                className="pagination__btn"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={!hasNext}
                            >
                                →
                            </button>

                            <span className="pagination__info">
                                Page {currentPage} of {totalPages}
                            </span>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

export default HomePage;
