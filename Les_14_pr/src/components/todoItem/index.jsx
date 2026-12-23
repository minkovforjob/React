
import TodoContext from "../../context";
import { useContext } from "react";
import styles from "./styles.module.css";
function TodoItem({ id, title, completed }) {
    const { todos, setTodos } = useContext(TodoContext);
    function toggleComplete() {
        setTodos(
            todos.map((todo) => {
                if (todo.id === id) {
                    console.log(completed);
                    // return { ...todo, completed: !completed };
                    return { ...todo, completed: !todo.completed };
                } else {
                    console.log(completed);
                    return todo;
                }
            }),
        );
    }
    function deleteTodo() {
        setTodos(todos.filter((todo) => todo.id !== id));
    }
    return (
        <li className={styles.cont}>
            <input type="checkbox" onChange={toggleComplete} checked={completed} />
            <span style={{ textDecoration: completed ? "line-through" : null }}>
                {id} {title}
            </span>
            {/* <span onClick={deleteTodo} style={{ color: "red", cursor: "pointer" }}>
                X
            </span> */}
            <button onClick={deleteTodo} style={{ cursor: "pointer" }}>Del</button>
        </li>
    );
}
export default TodoItem;