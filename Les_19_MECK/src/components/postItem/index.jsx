import GlobalContext from "../../context";
import { useContext } from "react";
import styles from "./styles.module.css";
import userIcon from "../../assets/icons/UserIcon.svg";


function PostItem({ id, title, text }) {
    const { deletePost } = useContext(GlobalContext);
    return (
        <li className={styles.contLi} key={id}>
            <img className={styles.userIcon} src={userIcon} alt="userIcon" />
            <div>
                <h3>{title}</h3>
                <p>{text}</p>
            </div>
            <div className={styles.cont3}>
                пост № {id}
                <button onClick={() => deletePost(id)} style={{ cursor: "pointer" }}>Удалить</button>

            </div>

        </li>
    );
}
export default PostItem;