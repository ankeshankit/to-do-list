import React, { useState } from "react";
import "./TodoList.css";
import { RiDeleteBin5Line } from "react-icons/ri";

const TodoList = () => {
  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodo([newTodo, ...todo]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setTodo(
      todo.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDelete = (id) => {
    setTodo(todo.filter((item) => item.id !== id));
  };

  return (
    <div className="todo-container-app">
      <h1>Todo List</h1>

      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          placeholder="Enter task here"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todo.map((item) => (
          <li key={item.id} className={item.completed ? "completed" : ""}>
            <span onClick={() => toggleComplete(item.id)}>
              {item.text}
            </span>

            <button onClick={() => handleDelete(item.id)}>
              <RiDeleteBin5Line />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
