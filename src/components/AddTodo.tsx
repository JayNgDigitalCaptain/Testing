import { useState, type FormEvent, type KeyboardEvent } from 'react';

interface AddTodoProps {
  onAdd: (text: string) => void;
}

export function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) return;
    
    onAdd(trimmedText);
    setText('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 w-full max-w-2xl mx-auto">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 text-base rounded-lg border border-gray-300 
                   bg-white shadow-sm transition-all duration-200
                   placeholder:text-gray-400
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                   hover:border-gray-400"
        autoFocus
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="px-6 py-3 text-base font-medium rounded-lg
                   bg-blue-600 text-white shadow-sm
                   transition-all duration-200
                   hover:bg-blue-700 hover:shadow-md
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600 disabled:hover:shadow-sm"
      >
        Add
      </button>
    </form>
  );
}
