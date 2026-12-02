import { useState } from "react";
import LanguageContext from "../../context";

function CustomProvider({ children }) {
    const [language, setLanguage] = useState("ru");

    return (
        <LanguageContext.Provider value={{ language, setLanguage }} >
            {children}
        </LanguageContext.Provider>
    );
}
export default CustomProvider;






// import { useState } from "react";
// import LanguageContext from "../../context";
// function CustomProvider({ children }) {
//     const [language, setLanguage] = useState("ru");

//     const increment = () => setCount(count + 1);
//     const decrement = () => setCount(count - 1);
//     const reset = () => setCount(0);
//     console.log("render provider");
//     return (
//         <LanguageContext.Provider value={{ count, increment, decrement, reset }}>
//             {children}
//         </LanguageContext.Provider>
//     );
// }
// export default CustomProvider;