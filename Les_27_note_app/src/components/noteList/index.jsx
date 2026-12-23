function NoteList() {
    return (<>
        <ul className={styles.cont}>
            {todos.map((todo) => {
                return <TodoItem key={todo.id} id={todo.id} title={todo.title} completed={todo.completed} />;
            })}
        </ul>
    </>);
}
export default NoteList;