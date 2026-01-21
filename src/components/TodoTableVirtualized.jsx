import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';
import './TodoTable.css';

function TodoTableVirtualized({ todos, userMap = {}, loading, height = 500 }) {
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

    const Row = ({ index, style }) => {
        const todo = todos[index];
        return (
            <div
                className="todo-table__row-virtual"
                style={style}
            >
                <div className="todo-table__cell--id">
                    <span className="todo-id">#{todo.id}</span>
                </div>
                <div className="todo-table__cell--todo">
                    <span className="todo-text">{todo.todo}</span>
                </div>
                <div className="todo-table__cell--status">
                    <span className={`status-badge ${todo.completed ? 'status-badge--completed' : 'status-badge--pending'}`}>
                        <span className="status-badge__icon">
                            {todo.completed ? '✓' : '○'}
                        </span>
                        {todo.completed ? 'Done' : 'Pending'}
                    </span>
                </div>
                <div className="todo-table__cell--user">
                    <button
                        className="user-link"
                        onClick={() => navigate(`/user/${todo.userId}`)}
                    >
                        @{userMap[todo.userId] || `user${todo.userId}`}
                    </button>
                </div>
                <div className="todo-table__cell--action">
                    <button
                        className="view-btn"
                        onClick={() => navigate(`/todo/${todo.id}`)}
                        aria-label={`View todo ${todo.id}`}
                    >
                        →
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="todo-table-container fade-in">
            {/* Header */}
            <div className="todo-table__header-virtual">
                <div className="todo-table__th--id">ID</div>
                <div className="todo-table__th--todo">Todo</div>
                <div className="todo-table__th--status">Status</div>
                <div className="todo-table__th--user">User</div>
                <div className="todo-table__th--action">View</div>
            </div>

            {/* Virtualized List */}
            <List
                height={height}
                itemCount={todos.length}
                itemSize={60}
                width="100%"
            >
                {Row}
            </List>
        </div>
    );
}

export default TodoTableVirtualized;
