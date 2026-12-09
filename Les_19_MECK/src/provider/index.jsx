import GlobalContext from "../context";
import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./styles.module.css";

const BASE_URL = "https://6b127c3d346a7b14ea7519a6.mockapi.io";

function CustomProvider({ children }) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);       // только первичная загрузка и «Повторить»
    const [loadError, setLoadError] = useState(null);   // ошибка загрузки списка
    const [deleteError, setDeleteError] = useState(null); // ошибка удаления
    const [deletingId, setDeletingId] = useState(null); // id поста, который сейчас удаляется

    async function getPosts() {
        try {
            const response = await axios.get(BASE_URL + "/posts");
            setPosts(response.data);
            setLoadError(null);
        } catch (e) {
            setLoadError(e.message);
        } finally {
            setLoading(false);
        }
    }

    // для кнопки «Повторить»
    function retry() {
        setLoading(true);
        setLoadError(null);
        getPosts();
    }

    async function addPost(newPost) {
        // ошибка уходит в форму, поэтому без try/catch
        const response = await axios.post(BASE_URL + "/posts", newPost);
        await getPosts();
        return response.data;
    }

    async function deletePost(id) {
        setDeleteError(null);
        setDeletingId(id);
        try {
            await axios.delete(BASE_URL + `/posts/${id}`);
            await getPosts();
        } catch (e) {
            setDeleteError(e.message);
        } finally {
            setDeletingId(null);
        }
    }

    function clearDeleteError() {
        setDeleteError(null);
    }

    useEffect(() => {
        getPosts();
    }, []);

    return (
        <GlobalContext.Provider
            value={{
                posts,
                loading,
                loadError,
                deleteError,
                deletingId,
                retry,
                clearDeleteError,
                addPost,
                deletePost,
            }}
        >
            <div className={styles.cont}>{children}</div>
        </GlobalContext.Provider>
    );
}

export default CustomProvider;