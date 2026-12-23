import { useState } from "react";
import { useBlogSettings } from "../../useBlogSettings";
import styles from "./styles.module.css";

function Article() {
    const { fontSize, lineHeight } = useBlogSettings();
    const [inpText, setInpText] = useState("Создание компонента для отображения текста (Article) - создайте файл Article.js. \nИспользуйте useBlogSettings для доступа к текущим настройкам из контекста. \nПримените настройки стилей напрямую к стилям компонента, обратите внимание на правильное применение единиц измерения и других стилевых свойств.");
    return (
        <textarea className={styles.inpText} style={{ fontSize: fontSize, lineHeight: lineHeight }}
            value={inpText}
            onChange={(e) => setInpText(e.target.value)}
            rows={15}
        />
    );
}
export default Article;



