//  компонент посредник и владеет состояниями настроек. 
// - нужен для удобства разработки, чтобы App был чистеньний

import { useState } from "react";
import BlogSettingsContext from "../../context";


function BlogSettingsProvider({ children }) {
    const [fontSize, setFontSize] = useState(16);
    const [lineHeight, setLineHeight] = useState(1.5);

    return (
        // т.о. {param} доступно всем его потомкам
        <BlogSettingsContext.Provider value={{ fontSize, setFontSize, lineHeight, setLineHeight }}>
            {children}
        </BlogSettingsContext.Provider>
    );
}
export default BlogSettingsProvider;