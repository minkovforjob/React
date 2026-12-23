//компонент посредник - нужен для удобства разработки
// чтобы App был чистельний
import { useState } from "react";
import TodoContext from "../../context";
function TodoProvider({ children }) {
    const [todos, setTodos] = useState([
        { id: 1, title: "First Task", completed: false },
        { id: 2, title: "Seconds Task", completed: false },
        { id: 3, title: "Third Task", completed: true },
    ]);

    return (
        // т.о. { todos, setTodos } доступно всем его потомкам
        <TodoContext.Provider value={{ todos, setTodos }}>
            {children}
        </TodoContext.Provider>
    );
}
export default TodoProvider;