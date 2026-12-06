// import GlobalContext from "../../context";
// import { useContext } from "react";
import styles from "./styles.module.css";
import userIcon from "../../assets/icons/UserIcon.svg";

function PostItem({ id, title, text }) {
    return (
        <div >
            <li className={styles.contLi}>
                <img className={styles.userIcon} src={userIcon} alt="userIcon" />
                <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                </div>
                <div className={styles.cont3}>
                    пост № {id}
                    <button>Удалить</button>
                </div>

            </li>
        </div >
    );
}
export default PostItem;