import { useBlogSettings } from "../../useBlogSettings";
import styles from "./styles.module.css";

const arrLineHeight = [0.8, 1, 1.2, 1.5, 2];
const arrFontSize = [12, 14, 16, 18, 20, 24];

function SettingsPanel() {
    const { fontSize, setFontSize, lineHeight, setLineHeight } = useBlogSettings();



    function handleChangeSize(e) {
        // console.log(e.target.value);
        // console.log(typeof e.target.value);
        setFontSize(Number(e.target.value));
    }
    function handleChangeHeight(e) {
        // console.log(e.target.value);
        // console.log(typeof e.target.value);
        setLineHeight(Number(e.target.value));
    }
    return (
        <div className={styles.cont}>

            <label htmlFor="fontSize">Font Size</label>
            <select id="fontSize" value={fontSize} onChange={handleChangeSize}>
                {arrFontSize.map((el) => {
                    return (
                        <option key={el} value={el}>
                            {el}
                        </option>)
                })}
            </select>
            <label htmlFor="lineHeight">Line Height</label>
            <select id="lineHeight" value={lineHeight} onChange={handleChangeHeight}>
                {arrLineHeight.map((el) => {
                    return (
                        <option key={el} value={el}>
                            {el}
                        </option>)
                })}
            </select>
        </div>);
}
export default SettingsPanel;