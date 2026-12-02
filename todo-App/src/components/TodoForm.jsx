
import { useState } from 'react';
import { IoIosAdd } from "react-icons/io";


function TodoForm({ onAddTask }) {
 
    const [task, setTask] = useState('');
 function handleSubmit(e) {
     e.preventDefault();
     if (task.trim() === ' ') return;
     onAddTask(task);
     setTask('');
    
 }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text"
                placeholder="What needs to be done?"
                value={task}
            onChange={(e) => setTask(e.target.value)}
            />
            <button type="submit"> <IoIosAdd /> </button>
        </form>
    );
}

export default TodoForm;