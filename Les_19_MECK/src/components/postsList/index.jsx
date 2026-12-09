import GlobalContext from "../../context";
import { useContext } from "react";
import PostItem from "../postItem";

import styles from "./styles.module.css";

function PostList() {
    const { posts } = useContext(GlobalContext);
    if (!posts || posts.length === 0) {
        return <p>Empty List</p>;
    }

    return (
        <div className={styles.contLi}>
            {/* <h2>Список постов</h2> */}
            <ul>
                {posts.map((el) => {
                    return (
                        <PostItem key={el.id} id={el.id} title={el.title} text={el.text} />
                    );
                })}
            </ul>
        </div>
    );
}
export default PostList;