import { useNavigate } from 'react-router-dom';
import './TodoTable.css';

function TodoTable({ todos, userMap = {}, loading }) {
    const navigate = useNavigate();

    if (loading) {
        return (
            <div className="todo-table-container">
                <div className="todo-table-skeleton">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="skeleton-row">
                            <div className="skeleton" style={{ width: '50px', height: '20px' }} />
                            <div className="skeleton" style={{ width: '60%', height: '20px' }} />
                            <div className="skeleton" style={{ width: '80px', height: '28px', borderRadius: '14px' }} />
                            <div className="skeleton" style={{ width: '60px', height: '20px' }} />
                            <div className="skeleton" style={{ width: '40px', height: '32px', borderRadius: '8px' }} />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="todo-table-container fade-in">
            <table className="todo-table">
                <thead>
                    <tr>
                        <th className="todo-table__th--id">ID</th>
                        <th className="todo-table__th--todo">Todo</th>
                        <th className="todo-table__th--status">Status</th>
                        <th className="todo-table__th--user">User</th>
                        <th className="todo-table__th--action">View</th>
                    </tr>
                </thead>
                <tbody>
                    {todos.map((todo, index) => (
                        <tr
                            key={todo.id}
                            className="todo-table__row"
                            style={{ animationDelay: `${index * 0.02}s` }}
                        >
                            <td className="todo-table__cell--id">
                                <span className="todo-id">#{todo.id}</span>
                            </td>
                            <td className="todo-table__cell--todo">
                                <span className="todo-text">{todo.todo}</span>
                            </td>
                            <td className="todo-table__cell--status">
                                <span className={`status-badge ${todo.completed ? 'status-badge--completed' : 'status-badge--pending'}`}>
                                    <span className="status-badge__icon">
                                        {todo.completed ? '✓' : '○'}
                                    </span>
                                    {todo.completed ? 'Done' : 'Pending'}
                                </span>
                            </td>
                            <td className="todo-table__cell--user">
                                <button
                                    className="user-link"
                                    onClick={() => navigate(`/user/${todo.userId}`)}
                                >
                                    @{userMap[todo.userId] || `user${todo.userId}`}
                                </button>
                            </td>
                            <td className="todo-table__cell--action">
                                <button
                                    className="view-btn"
                                    onClick={() => navigate(`/todo/${todo.id}`)}
                                    aria-label={`View todo ${todo.id}`}
                                >
                                    →
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TodoTable;
