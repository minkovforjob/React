import { useContext } from "react";
import BlogSettingsContext from "../context";

export function useBlogSettings() {
    const context = useContext(BlogSettingsContext);

    if (context === null) {
        throw new Error("хук useBlogSettings нужно использовать внутри BlogSettingsProvider");
    }

    return context;
}


