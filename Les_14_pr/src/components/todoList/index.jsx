import TodoContext from "../../context";
import { useContext } from "react";
import TodoItem from "../todoItem";
import styles from "./styles.module.css";
function TodoList() {
    const { todos } = useContext(TodoContext);
    return (
        <ul className={styles.cont}>
            {todos.map((todo) => {
                return <TodoItem key={todo.id} id={todo.id} title={todo.title} completed={todo.completed} />;
            })}
        </ul>
    );
}
export default TodoList;