function NoteItem({ id, title, text }) {
    // const {notes,setNotes} = useContext(TodoContext);

    /* function toggleComplete() {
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
    } */

    function deleteTodo() {
        setTodos(notes.filter((el) => el.id !== id));
    }

    return (<li className={styles.cont}> <input type="checkbox"
        onChange={toggleComplete}
        checked={completed} />
        <span style={{ textDecoration: completed ? "line-through" : null }} > {id}{title}
        </span> {
            /* <span onClick={deleteTodo} style={{ color: "red", cursor: "pointer" }}>
                X
            </span> */
        }
        <button onClick={deleteTodo} style={{ cursor: "pointer" }}>Del</button> </li>);
}

export default NoteItem;