import { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { fetchAllTodos, fetchAllUsers, fetchUserById as fetchUserByIdApi } from '../services/todoApi';

const TodoContext = createContext();

export function TodoProvider({ children }) {
    const [todos, setTodos] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Cache for full user data (to avoid re-fetching)
    const usersCache = useRef({});

    // Fetch data once on mount
    useEffect(() => {
        let mounted = true;

        const loadData = async () => {
            try {
                setLoading(true);
                const [todosData, usersData] = await Promise.all([
                    fetchAllTodos(),
                    fetchAllUsers()
                ]);

                if (mounted) {
                    setTodos(todosData.todos);
                    setUsers(usersData.users);
                }
            } catch (err) {
                if (mounted) setError(err.message);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        loadData();
        return () => { mounted = false; };
    }, []);

    // Create userMap for quick lookups
    const userMap = useMemo(() => {
        const map = {};
        users.forEach(user => {
            map[user.id] = user.username;
        });
        return map;
    }, [users]);

    // Computed stats
    const stats = useMemo(() => ({
        total: todos.length,
        completed: todos.filter(t => t.completed).length,
        pending: todos.filter(t => !t.completed).length
    }), [todos]);

    // Get todos by user ID
    const getTodosByUserId = useCallback((userId) => {
        return todos.filter(todo => todo.userId === parseInt(userId));
    }, [todos]);

    // Get todo by ID
    const getTodoById = useCallback((id) => {
        return todos.find(todo => todo.id === parseInt(id));
    }, [todos]);

    // Get full user by ID (with caching)
    const fetchUserById = useCallback(async (id) => {
        const userId = parseInt(id);

        // Return cached user if available
        if (usersCache.current[userId]) {
            return usersCache.current[userId];
        }

        // Fetch and cache
        const userData = await fetchUserByIdApi(userId);
        usersCache.current[userId] = userData;
        return userData;
    }, []);

    // Get basic user info from initial load
    const getUserById = useCallback((id) => {
        return users.find(user => user.id === parseInt(id));
    }, [users]);

    const value = {
        todos,
        users,
        userMap,
        stats,
        loading,
        error,
        getTodosByUserId,
        getTodoById,
        getUserById,
        fetchUserById  // Cached API call
    };

    return (
        <TodoContext.Provider value={value}>
            {children}
        </TodoContext.Provider>
    );
}

export const useTodos = () => {
    const context = useContext(TodoContext);
    if (!context) {
        throw new Error('useTodos must be used within a TodoProvider');
    }
    return context;
};
