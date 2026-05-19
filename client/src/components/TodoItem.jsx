import { updateTodo, deleteTodo } from '../services/api';
import { useState } from 'react';

export default function TodoItem({ todo, onTodoUpdated, onTodoDeleted }) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      await updateTodo(todo._id, { completed: !todo.completed });
      onTodoUpdated();
    } catch (error) {
      console.error('Failed to update todo:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this todo?')) {
      setLoading(true);
      try {
        await deleteTodo(todo._id);
        onTodoDeleted();
      } catch (error) {
        console.error('Failed to delete todo:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start flex-1">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            disabled={loading}
            className="mt-1 mr-4 w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
          />
          <div className="flex-1">
            <h3
              className={`text-lg font-semibold ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
              }`}
            >
              {todo.title}
            </h3>
            {todo.description && (
              <p
                className={`text-sm mt-1 ${
                  todo.completed ? 'text-gray-300' : 'text-gray-600'
                }`}
              >
                {todo.description}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-2">
              {new Date(todo.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="ml-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 disabled:bg-red-400 transition-colors text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
