import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTodos } from '../context/TodoContext';
import MacWindow from '../components/MacWindow';
import './TaskDetailPage.css';

function TaskDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getTodoById, fetchUserById, loading: contextLoading } = useTodos();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const todo = getTodoById(id);

    useEffect(() => {
        let mounted = true;

        const loadUser = async () => {
            if (!todo) return;
            try {
                const userData = await fetchUserById(todo.userId);
                if (mounted) setUser(userData);
            } catch (err) {
                console.error('Failed to fetch user:', err);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        if (!contextLoading && todo) {
            loadUser();
        }

        return () => { mounted = false; };
    }, [todo, contextLoading]);

    if (contextLoading || loading) {
        return (
            <div className="detail-page">
                <div className="detail-page__container">
                    <MacWindow title="Loading...">
                        <div className="detail-skeleton">
                            <div className="skeleton" style={{ width: '60%', height: '32px', marginBottom: '24px' }} />
                            <div className="skeleton" style={{ width: '100%', height: '24px', marginBottom: '16px' }} />
                            <div className="skeleton" style={{ width: '40%', height: '24px', marginBottom: '16px' }} />
                            <div className="skeleton" style={{ width: '50%', height: '24px' }} />
                        </div>
                    </MacWindow>
                </div>
            </div>
        );
    }

    if (!todo) {
        return (
            <div className="detail-page">
                <div className="detail-page__container">
                    <button className="back-btn" onClick={() => navigate('/')}>
                        ← Back to Gallery
                    </button>
                    <MacWindow title="Error">
                        <div className="error-content">
                            <h2>Task not found</h2>
                            <p>Unable to load task details</p>
                        </div>
                    </MacWindow>
                </div>
            </div>
        );
    }

    return (
        <div className="detail-page">
            <div className="detail-page__container">
                <MacWindow title={`Task #${todo.id}`} onClose={() => navigate('/')}>
                    <div className="task-detail">
                        <div className="task-detail__icon-wrapper">
                            <span className="task-detail__icon">
                                {todo.completed ? '✓' : '📋'}
                            </span>
                        </div>

                        <h2 className="task-detail__title">Task Details</h2>

                        <div className="task-detail__content">
                            <div className="task-detail__field">
                                <span className="task-detail__label">Description</span>
                                <p className="task-detail__value task-detail__value--description">
                                    {todo.todo}
                                </p>
                            </div>

                            <div className="task-detail__row">
                                <div className="task-detail__field">
                                    <span className="task-detail__label">Status</span>
                                    <span className={`task-detail__status ${todo.completed ? 'task-detail__status--completed' : 'task-detail__status--pending'}`}>
                                        <span className="task-detail__status-icon">
                                            {todo.completed ? '✓' : '○'}
                                        </span>
                                        {todo.completed ? 'Completed' : 'Pending'}
                                    </span>
                                </div>

                                <div className="task-detail__field">
                                    <span className="task-detail__label">Assigned To</span>
                                    <button
                                        className="task-detail__user-link"
                                        onClick={() => navigate(`/user/${todo.userId}`)}
                                    >
                                        @{user?.username || `user${todo.userId}`}
                                    </button>
                                </div>

                                <div className="task-detail__field">
                                    <span className="task-detail__label">Task ID</span>
                                    <span className="task-detail__value">#{todo.id}</span>
                                </div>
                            </div>
                        </div>


                    </div>
                </MacWindow>
            </div>
        </div>
    );
}

export default TaskDetailPage;
