import React from 'react';
import { Trash2, Circle, CheckCircle2 } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={`flex items-center justify-between p-4 mb-3 border rounded-md transition-colors ${
      todo.completed 
        ? 'bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600' 
        : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
    }`}>
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onToggle(todo)}>
        {todo.completed ? (
          <CheckCircle2 className="text-blue-500" size={20} />
        ) : (
          <Circle className="text-gray-400" size={20} />
        )}
        <span className={`text-sm ${
          todo.completed ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-800 dark:text-gray-100'
        }`}>
          {todo.title}
        </span>
      </div>
      <button 
        onClick={() => onDelete(todo.id)}
        className="text-gray-400 hover:text-red-500 transition-colors"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default React.memo(TodoItem);