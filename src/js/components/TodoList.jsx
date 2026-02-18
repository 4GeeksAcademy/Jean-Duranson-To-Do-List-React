import React, { useState } from "react";
import "../../styles/TodoList.css";


const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (event) => {
        const newTodo = inputValue.trim();
        if (event.key === "Enter" && newTodo !== "") {
            setTodos([...todos, newTodo]);
            setInputValue("");
        }
    };

    const handleDelete = (indexToRemove) => {
        setTodos(todos.filter((_, index) => index !== indexToRemove));
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">
                    <h1 className="text-center todo-title">todos</h1>

                    <div className="card shadow-lg custom-paper border-0">
                        <ul className="list-group list-group-flush rounded-0">

                            <li className="list-group-item p-0 border-bottom">
                                <input
                                    type="text"
                                    className="form-control border-0 custom-input py-3 px-4"
                                    placeholder="What needs to be done?"
                                    value={inputValue}
                                    onChange={(event) => setInputValue(event.target.value)}
                                    onKeyDown={handleKeyDown}
                                />
                            </li>

                            {todos.map((todo, index) => (
                                <li
                                    key={index}
                                    className="list-group-item d-flex justify-content-between align-items-center py-3 px-4 todo-item border-bottom"
                                >
                                    <span className="todo-text">{todo}</span>

                                    <span
                                        className="delete-icon"
                                        onClick={() => handleDelete(index)}
                                        title="Eliminar tarea"
                                    >
                                        <i className="fa-solid fa-xmark"></i>
                                    </span>

                                </li>
                            ))}
                        </ul>

                        <div className="card-footer bg-white text-muted py-2 px-3 footer-text border-top-0">
                            {todos.length === 0
                                ? "No hay tareas, añadir tareas"
                                : `${todos.length} item${todos.length !== 1 ? 's' : ''} left`}
                        </div>
                    </div>

                    <div className="paper-edge-1 mx-auto"></div>
                    <div className="paper-edge-2 mx-auto"></div>
                </div>
            </div>
        </div>
    );
};

export default TodoList;