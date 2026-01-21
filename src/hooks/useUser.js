import { useState, useEffect } from 'react';
import { useTodos } from '../context/TodoContext';

/**
 * Custom hook for fetching full user details
 * Uses cached data from context when available, fetches full data from API
 * @param {string|number} userId - User ID to fetch
 */
export function useUser(userId) {
    const { fetchUserById, getTodosByUserId } = useTodos();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;

        const loadUser = async () => {
            try {
                setLoading(true);
                // Fetch full user data (uses cache from context)
                const userData = await fetchUserById(userId);
                if (mounted) setUser(userData);
            } catch (err) {
                if (mounted) setError(err.message);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        loadUser();
        return () => { mounted = false; };
    }, [userId]);

    // Get user's todos from global state (no extra API call)
    const userTodos = getTodosByUserId(userId);
    const completedTodos = userTodos.filter(t => t.completed);
    const pendingTodos = userTodos.filter(t => !t.completed);

    return {
        user,
        loading,
        error,
        todos: userTodos,
        completedTodos,
        pendingTodos
    };
}
