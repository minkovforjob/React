import { useContext } from "react";
import LanguageContext from "../../context";
import styles from "./styles.module.css";
function TextComponent() {

    const { language } = useContext(LanguageContext);

    return (
        <div >
            {language === "ru"
                ? <h2 >Selected Russian </h2>
                : <h2 >Selected English</h2>}

        </div>
    );
}
export default TextComponent;