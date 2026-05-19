import { useEffect, useState } from 'react';
import Header from '../components/Header';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { getTodos } from '../services/api';

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTodos = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getTodos();
      setTodos(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load todos');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleTodoAdded = () => {
    fetchTodos();
  };

  const handleTodoUpdated = () => {
    fetchTodos();
  };

  const handleTodoDeleted = () => {
    fetchTodos();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <TodoForm onTodoAdded={handleTodoAdded} />
        <TodoList
          todos={todos}
          loading={loading}
          error={error}
          onTodoUpdated={handleTodoUpdated}
          onTodoDeleted={handleTodoDeleted}
        />
      </main>
    </div>
  );
}
