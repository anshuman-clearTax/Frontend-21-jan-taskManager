import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import MacWindow from '../components/MacWindow';
import './UserProfilePage.css';

function UserProfilePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, loading, error, todos, completedTodos, pendingTodos } = useUser(id);

    if (loading) {
        return (
            <div className="user-page">
                <div className="user-page__container">
                    <MacWindow title="Loading...">
                        <div className="user-skeleton">
                            <div className="skeleton skeleton--avatar" />
                            <div className="skeleton" style={{ width: '60%', height: '24px', margin: '16px auto' }} />
                            <div className="skeleton" style={{ width: '40%', height: '18px', margin: '8px auto' }} />
                        </div>
                    </MacWindow>
                </div>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="user-page">
                <div className="user-page__container">
                    <MacWindow title="Error" onClose={() => navigate('/')}>
                        <div className="error-content">
                            <h2>User not found</h2>
                            <p>{error || 'Unable to load user details'}</p>
                        </div>
                    </MacWindow>
                </div>
            </div>
        );
    }

    return (
        <div className="user-page">
            <div className="user-page__container user-page__container--landscape">
                <MacWindow title={`${user.firstName} ${user.lastName}`} onClose={() => navigate('/')}>
                    <div className="user-profile user-profile--landscape">
                        {/* Left Column - User Info */}
                        <div className="user-profile__left">
                            <div className="user-profile__header">
                                <div className="user-profile__avatar-wrapper">
                                    <img
                                        src={user.image}
                                        alt={`${user.firstName} ${user.lastName}`}
                                        className="user-profile__avatar"
                                    />
                                    <span className={`user-profile__status ${user.role === 'admin' ? 'user-profile__status--admin' : ''}`}>
                                        {user.role}
                                    </span>
                                </div>
                                <h2 className="user-profile__name">{user.firstName} {user.lastName}</h2>
                                <p className="user-profile__username">@{user.username}</p>
                            </div>

                            <div className="user-profile__section">
                                <h3 className="user-profile__section-title">Contact</h3>
                                <div className="user-profile__info-row">
                                    <span className="user-profile__icon">📧</span>
                                    <span className="user-profile__value">{user.email}</span>
                                </div>
                                <div className="user-profile__info-row">
                                    <span className="user-profile__icon">📱</span>
                                    <span className="user-profile__value">{user.phone}</span>
                                </div>
                            </div>

                            {user.company && (
                                <div className="user-profile__section">
                                    <h3 className="user-profile__section-title">Work</h3>
                                    <div className="user-profile__card">
                                        <div className="user-profile__company-name">{user.company.name}</div>
                                        <div className="user-profile__company-title">{user.company.title}</div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Column - Assigned Tasks */}
                        <div className="user-profile__right">
                            <div className="user-profile__tasks">
                                <h3 className="user-profile__section-title">
                                    Assigned Tasks
                                    <span className="user-profile__task-count">{todos.length}</span>
                                </h3>

                                <div className="user-profile__task-stats">
                                    <div className="task-stat task-stat--completed">
                                        <span className="task-stat__value">{completedTodos.length}</span>
                                        <span className="task-stat__label">Done</span>
                                    </div>
                                    <div className="task-stat task-stat--pending">
                                        <span className="task-stat__value">{pendingTodos.length}</span>
                                        <span className="task-stat__label">Pending</span>
                                    </div>
                                </div>

                                <div className="user-profile__task-list">
                                    {todos.slice(0, 6).map(todo => (
                                        <div
                                            key={todo.id}
                                            className="task-item"
                                            onClick={() => navigate(`/todo/${todo.id}`)}
                                        >
                                            <span className={`task-item__status ${todo.completed ? 'task-item__status--done' : ''}`}>
                                                {todo.completed ? '✓' : '○'}
                                            </span>
                                            <span className="task-item__text">{todo.todo}</span>
                                        </div>
                                    ))}
                                    {todos.length > 6 && (
                                        <div className="task-item task-item--more">
                                            +{todos.length - 6} more tasks
                                        </div>
                                    )}
                                    {todos.length === 0 && (
                                        <div className="task-item task-item--empty">
                                            No tasks assigned
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </MacWindow>
            </div>
        </div>
    );
}

export default UserProfilePage;
