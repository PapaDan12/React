import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build a project" },
  ]);

  return (
    <div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.task}</li>
        ))}
      </ul>
      <button onClick={() => setTodos([...todos, { id: 3, task: "Celebrate" }])}>
        Add Todo
      </button>
    </div>
  );
}
 export default TodoList;