import { useContext } from "react";
import LanguageContext from "../../context";

function LanguageSwitcher() {

    const {language, setLanguage} = useContext(LanguageContext);

function handleSwitch() {
    language === "ru" ? setLanguage("en") : setLanguage("ru");
}
    
    return (
        <div>
            <button onClick={handleSwitch}>Switch Language</button>
        </div>
    );
}
export default LanguageSwitcher;