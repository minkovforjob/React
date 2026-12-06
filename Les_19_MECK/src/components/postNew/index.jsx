import GlobalContext from "../../context";
import { useContext } from "react";
import { useForm } from "react-hook-form";

import styles from "./styles.module.css";

function PostNew() {
    const { addPost } = useContext(GlobalContext);
    // const { setNewPost } = useContext(GlobalContext);
    const { register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();


    async function onSubmit(data) {
        await addPost(data);
        reset();
    }
    return (
        <form className={styles.cont} onSubmit={handleSubmit(onSubmit)}>
            <h2>Новый пост</h2>
            <input
                placeholder="Заголовок"
                {...register("title", {
                    required: {
                        value: true,
                        message: "Введите заголовок"
                    }
                })}
            />
            {errors.title && <p>{errors.title.message}</p>}

            <textarea
                placeholder="Введите текст поста"
                {...register("text", {
                    required: {
                        value: true,
                        message: "Введите текст поста"
                    }
                })}
            />
            {errors.text && <p>{errors.text.message}</p>}
            <button type="submit">Опубликовать</button>

        </form >


    );
}
export default PostNew;




// function handleSubmit(event) {
//     event.preventDefault();
//     const title = event.target.title.value;
//     const text = event.target.text.value;

//     addPost({ title, text });
// }