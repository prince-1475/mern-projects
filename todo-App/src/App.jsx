
import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoItem from './components/TodoItem.jsx';
function App() {


 
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks');

  if (!savedTasks) {
    return [];
  }

  const parsedTasks = JSON.parse(savedTasks);

  return parsedTasks.map((task) => ({
    ...task,
    id: task.id || crypto.randomUUID()
  }));
});

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');


  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));

  }, [tasks]);



  function addTask(task) {
    setTasks([...tasks, {
      id:crypto.randomUUID(),
      text: task, completed: false
    }]);
  }


  function deleteTask(idTodelete) {
    setTasks(
      tasks.filter((task) => task.id !== idTodelete)
    );
  }

  function updateTask(idToUpdate, newText) {
    setTasks(
      tasks.map((task) =>
        task.id === idToUpdate
          ? { ...task, text: newText }
          : task
      )
    );
  }

  function toggleTask(idToToggle) {
    setTasks(
      tasks.map((task) =>
        task.id === idToToggle
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }


  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.text
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !task.completed) ||
      (filter === 'completed' && task.completed);

    return matchesSearch && matchesFilter;
  });





  return (
    <div>
      <h1> Todo-App</h1>
      <p> Manage your daily tasks easily.</p>

      <TodoForm onAddTask={addTask} />
      <div>
        <button onClick={() => setFilter('all')}>
          All
        </button>
        <button onClick={() => setFilter('active')}>
          Active
        </button>
        <button onClick={() => setFilter('completed')}>
          Completed
        </button>
      </div>


      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
      
{filteredTasks.map((task) => (
  <TodoItem
    key={task.id}
    task={task}
    onToggle={() => toggleTask(task.id)}
    onDelete={() => deleteTask(task.id)}
    onUpdate={(newText) => updateTask(task.id, newText)}
  />
))}

      </ul>
    </div>
  );
}
export default App;