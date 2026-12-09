import GlobalContext from "../../context";
import { useContext } from "react";
import PostItem from "../postItem";

import styles from "./styles.module.css";

function PostList() {
    const {
        posts,
        loading,
        loadError,
        deleteError,
        retry,
        clearDeleteError,
    } = useContext(GlobalContext);

    // 1. Загрузка
    if (loading) return <p>Загрузка...</p>;

    // 2. Ошибка загрузки заменяет список
    if (loadError) {
        return (
            <div role="alert">
                <p>Не удалось загрузить посты: {loadError}</p>
                <button onClick={retry}>Повторить</button>
            </div>
        );
    }

    // 3. Пустой список
    if (!posts || posts.length === 0) {
        return <p>Empty List</p>;
    }

    // сортировка копии, а не самого состояния
    const sortedPosts = [...posts].sort((a, b) => b.id - a.id);

    return (
        <div className={styles.contLi}>
            {/* 4. Ошибка удаления показывается над списком */}
            {deleteError && (
                <div role="alert">
                    <p>Не удалось удалить пост: {deleteError}</p>
                    <button onClick={clearDeleteError}>Закрыть</button>
                </div>
            )}

            <ul>
                {sortedPosts.map((el) => (
                    <PostItem key={el.id} id={el.id} title={el.title} text={el.text} />
                ))}
            </ul>
        </div>
    );
}

export default PostList;