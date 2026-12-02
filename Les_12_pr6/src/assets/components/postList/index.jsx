import axios from "axios";
import { useEffect, useState } from "react";
import Post from "../post";
import styles from "./styles.module.css";
function PostList() {
    const BASE_URL = "https://jsonplaceholder.typicode.com";
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(0);

    async function fetchPosts() {
        try {
            const response = await axios.get(BASE_URL + "/posts?_start=" + page + "&_limit=5");
            setPosts(response.data);
            // return response.data;
            console.log(response.data);
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        fetchPosts();
    }, [page]);
    // fetchPosts();
    function fetchPreviosPosts() {
        (page !== 0) ? setPage(prev => prev - 5) : setPage(prev);
    }

    function fetchNextPosts() {
        (page < 95) ? setPage(prev => prev + 5) : setPage(prev);
    }
    return (
        <div>
            <h2>PostList</h2>
            <button onClick={fetchPreviosPosts} className={styles.btn}>Previos</button>
            <button onClick={fetchNextPosts} className={styles.btn}>Next</button>
            {posts.map((el) => {
                return <Post key={el.id} data={el} />
            })}

        </div>
    );
}
export default PostList;

/* Задание 2
Создание приложения "Лента постов" с использованием Axios и React

Шаг 1: Подготовка среды
1. Создайте новый проект React при помощи vite.
2. Установите axios: npm install axios.
3. Создайте необходимые файлы и папки: PostList.jsx, Post.jsx.

  Шаг 2: Создание стилей
1. Для каждого компонента создайте соответствующий CSS модуль в папке src / styles /.
●	App.module.css
●	PostList.module.css
●	Post.module.css

Шаг 3: Обработка данных в компоненте PostList.jsx
1. Компонент списка постов: Этот компонент будет отвечать за загрузку, хранение и отображение списка постов.
●	Использование состояний(useState): Управляйте состоянием постов и номером текущей страницы.
●	Загрузка данных(useEffect + axios): Загрузите данные из сети при помощи axios при первой загрузке компонента.
●	* Рендеринг и пагинация(постраничное разбиение): Отобразите посты и реализуйте логику для перехода по страницам
  с помощью кнопок.

Шаг 4: Показ каждого поста через Post.jsx
1. Для каждого поста используйте компонент Post, который будет получать данные о посте и отображать их.
●	Props: Компонент будет получать данные каждого поста через props.
●	Рендеринг данных: Внутри компонента организуйте отображение информации о посте, такой как заголовок, текст и информация об авторе.

Шаг 5: Подключение и рендер компонентов
1. В главном файле App.js подключите компонент PostList.
●	Импорт и использование стилей: Стилизуйте основной компонент, используя CSS модули, чтобы все компоненты гармонично смотрелись вместе.
●	Интеграция компонентов: Интегрируйте PostList для отображения на стартовой странице.

Шаг 6: Тестирование и оптимизация
1. Проверка функциональности: Запустите приложение и убедитесь, что все данные загружаются правильно и пагинация работает корректно.
2. Рефакторинг: Улучшите код, где это возможно, для повышения производительности и читаемости.
*/

// 
// const BASE_URL = "https://jsonplaceholder.typicode.com";
// function App() {
//   async function fetchPosts() {
//     try {
//       const response = await axios.get(BASE_URL + "/posts");
//       return response.data;
//     } catch (error) {
//       console.error(error);
//     }
//   }
//   fetchPosts();

//   return <div></div>;
// }
// export default App;

