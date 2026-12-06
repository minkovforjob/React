import { useEffect, useState } from "react";
function ListItems() {
    const [items, setItems] = useState([]);
    const [inputValue, setInputValue] = useState("");


    function addItem(event) {
        event.preventDefault();
        setItems([...items, inputValue]);
        setInputValue("");
    }
    useEffect(() => {
        console.log("items changed");
    }, []);

    return (
        <div>
            <form onSubmit={addItem}>
                <input
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    type="text"
                    placeholder="Add a new task"
                />
                <button type="submit">Add todo</button>
            </form>
            <ul >
                {items.map((el) => {
                    return <li key={Math.random()}>{el}</li>;
                })}
            </ul>
        </div>
    );
}
export default ListItems;