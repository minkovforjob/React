import { useState, useContext } from "react";
import TodoContext from "../../context";
import styles from "./styles.module.css";
function TodoForm() {
    const [title, setTitle] = useState("");
    const { todos, setTodos } = useContext(TodoContext);

    const handleSubmit = (event) => {
        event.preventDefault();
        const new_id = todos.reduce((max, el) => { return (el.id > max) ? el.id : max }, 0) + 1;

        setTodos([...todos, { id: new_id, title, completed: false }]);
        setTitle("");
    };
    console.log(todos);
    return (
        <form className={styles.contForm} onSubmit={handleSubmit}>
            <input className={styles.inp_form}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                type="text"
                placeholder="Add a new task"
            />
            <button className={styles.btn} type="submit">Add todo</button>
        </form>
    );
}
export default TodoForm;


