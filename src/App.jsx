import { useState, useEffect } from 'react';

const Todo = () => {
const [text, setText] = useState('');
const [todos, setTodos] = useState([]);
const [editingId, setEditingId] = useState(null);
const [editingText, setEditingText] = useState('');
const [filter, setFilter] = useState('all');


useEffect(() => {
const storedTodos = localStorage.getItem('todos');
if (storedTodos) {
setTodos(JSON.parse(storedTodos));
}
}, []);


const saveTodos = (newTodos) => {
setTodos(newTodos);
localStorage.setItem('todos', JSON.stringify(newTodos));
};

const addTodo = () => {
if (!text.trim()) return;
const newTodo = {
id: Date.now(),
text,
completed: false,
updatedAt: null
};
saveTodos([...todos, newTodo]);
setText('');
};

const removeTodo = (id) => {
const newTodos = todos.filter(t => t.id !== id);
saveTodos(newTodos);
};

const updateTodo = (id) => {
if (!editingText.trim()) return;
const newTodos = todos.map(t =>
t.id === id ? { ...t, text: editingText, updatedAt: new Date().toLocaleString() } : t
);
saveTodos(newTodos);
setEditingId(null);
setEditingText('');
};

const toggleCompleted = (id) => {
const newTodos = todos.map(t =>
t.id === id ? { ...t, completed: !t.completed } : t
);
saveTodos(newTodos);
};


const filteredTodos = todos.filter(t => {
if (filter === 'active') return !t.completed;
if (filter === 'completed') return t.completed;
return true; 
});

return ( <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg"> <h1 className="text-2xl font-bold mb-4 text-center">Todo List</h1>


  
  <div className="flex mb-4">
    <input
      type="text"
      value={text}
      onChange={e => setText(e.target.value)}
      placeholder="Add new task..."
      className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <button
      onClick={addTodo}
      className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-r-lg hover:bg-blue-600 transition-colors"
    >
      Qo'shish
    </button>
  </div>

  
  <div className="flex justify-center gap-2 mb-4">
    <button 
      onClick={() => setFilter('all')} 
      className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
    >
      Barchasi
    </button>
    <button 
      onClick={() => setFilter('active')} 
      className={`px-3 py-1 rounded ${filter === 'active' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
    >
      Active
    </button>
    <button 
      onClick={() => setFilter('completed')} 
      className={`px-3 py-1 rounded ${filter === 'completed' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
    >
      Noactive
    </button>
  </div>

 
  <ul>
    {filteredTodos.map(t => (
      <li 
        key={t.id} 
        className={`flex flex-col mb-2 p-2 rounded hover:bg-gray-200 transition-colors ${
          t.completed ? 'bg-green-100' : 'bg-gray-100'
        }`}
      >
        {editingId === t.id ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={editingText}
              onChange={e => setEditingText(e.target.value)}
              className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={() => updateTodo(t.id)}
              className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Saqlash
            </button>
            <button
              onClick={() => setEditingId(null)}
              className="px-2 py-1 bg-gray-400 text-white rounded hover:bg-gray-500 transition-colors"
            >
              Bekor qilish
            </button>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <div
              onClick={() => toggleCompleted(t.id)}
              className="flex-1 cursor-pointer"
            >
              <span className={t.completed ? 'line-through text-gray-500' : ''}>{t.text}</span>
              {t.updatedAt && (
                <div className="text-xs text-gray-500">Edited at: {t.updatedAt}</div>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingId(t.id);
                  setEditingText(t.text);
                }}
                className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition-colors"
              >
                Tahrirlash
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeTodo(t.id);
                }}
                className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                O'chirish
              </button>
            </div>
          </div>
        )}
      </li>
    ))}
  </ul>
</div>

);
};

export default Todo;
