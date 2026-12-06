import logo from "../../assets/icons/layer1.svg";
import styles from "./styles.module.css";
function Header() {
    const mMenu = ["Главная", "Музыка", "Сообщества", "Друзья"];

    return (
        <div className={styles.cont}>
            <img className={styles.logo} src={logo} alt="Logo" />
            <nav className={styles.mMenu}>
                {mMenu.map((item, index) => (
                    <a href="#">{item}</a>))}
            </nav>
        </div>
    );
}
export default Header;