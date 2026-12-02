import { useEffect, useRef, useState } from 'react';

function TodoItem({ task, onToggle, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedText, setEditedText] = useState(task.text);


    const editInputRef = useRef(null);

    useEffect(() => {
        if (isEditing) {
            editInputRef.current?.focus();

        }

    }, [isEditing]);

    return (
        <li>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={onToggle}
            />

            {isEditing ? (
                <input
                    ref={editInputRef}
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                />
            ) : (
                <span
                    style={{
                        textDecoration: task.completed
                            ? 'line-through'
                            : 'none'
                    }}
                >
                    {task.text}
                </span>
            )}

            <button onClick={() => setIsEditing(true)}>
                Edit
            </button>


            {isEditing && (
                <button
                    onClick={() => {
                        if (!editedText.trim()) {
                            alert('Task text cannot be empty.');
                            return;
                        }

                        onUpdate(editedText.trim());
                        setIsEditing(false);
                    }}
                >
                    Save
                </button>
            )}


            <button onClick={onDelete}>
                Delete
            </button>



        </li>
    );
}

export default TodoItem;
