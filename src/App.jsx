import React, { useEffect, useState, useMemo, useCallback, Suspense, lazy } from 'react';
import logo from './assets/logo.png';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, toggleTodo, deleteTodo } from './redux/todoSlice';
import TodoItem from './components/TodoItem';
import { Moon, Sun } from 'lucide-react';

const TodoInput = lazy(() => import('./components/TodoInput'));

export default function App() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.todos);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const incompleteTodos = useMemo(() => items.filter(t => !t.completed), [items]);
  const completeTodos = useMemo(() => items.filter(t => t.completed), [items]);

  const handleToggle = useCallback((todo) => {
    dispatch(toggleTodo(todo));
  }, [dispatch]);

  const handleDelete = useCallback((id) => {
    dispatch(deleteTodo(id));
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300 py-10">
      <div className="max-w-3xl mx-auto px-4">

        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center mx-auto">
            <img src={logo} alt="Logo" className="h-12" />
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="absolute top-5 right-5 p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <Suspense fallback={<p className="text-center text-gray-500 mb-8">Memuat input...</p>}>
          <TodoInput />
        </Suspense>

        {loading && <p className="text-center text-gray-500">Memuat data...</p>}

        <div className="mb-6">
          <div className="flex justify-between ">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-blue-500 font-semibold text-sm">
              Belum Selesai
              <span className="bg-blue-500 text-white rounded-full px-2 py-0.5 text-xs">
                {incompleteTodos.length}
              </span>
            </div>
          </div>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-purple-500 font-semibold text-sm">
              Selesai
              <span className="bg-purple-500 text-white rounded-full px-2 py-0.5 text-xs">
                {completeTodos.length} dari {items.length}
              </span>
            </div>
          </div>
          </div>
          {incompleteTodos.map(todo => (
            <TodoItem 
              key={`inc-${todo.id}`} 
              todo={todo} 
              onToggle={handleToggle} 
              onDelete={handleDelete} 
            />
          ))}
        </div>

        <div>
          {completeTodos.map(todo => (
            <TodoItem 
              key={`comp-${todo.id}`} 
              todo={todo} 
              onToggle={handleToggle} 
              onDelete={handleDelete} 
            />
          ))}
        </div>

      </div>
    </div>
  );
}