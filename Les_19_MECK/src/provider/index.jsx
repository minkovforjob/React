import GlobalContext from "../context";
import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./styles.module.css";

const BASE_URL = "https://6b127c3d346a7b14ea7519a6.mockapi.io";
function CustomProvider({ children }) {
    const [posts, setPosts] = useState([]);
    // const [newPost, setNewPost] = useState({
    //     title: "",
    //     text: ""
    // });
    async function getPosts() {
        try {
            const response = await axios.get(BASE_URL + "/posts");
            setPosts(response.data);
        } catch (error) {
            console.error(error);
        }
    }


    async function addPost(newPost) {
        try {
            const response = await axios.post(BASE_URL + "/posts", newPost);
            await getPosts();
            return response.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    async function deletePost(id) {

        console.log("function deletePost");
        try {
            await axios.delete(BASE_URL + `/posts/${id}`);
            await getPosts();
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    //     async function deletePost(id) {
    //     try {
    //         await axios.delete(`${BASE_URL}/posts/${id}`);
    //         await getPosts();
    //     } catch (error) {
    //         console.error(error);
    //         throw error;
    //     }
    // }


    useEffect(() => {
        getPosts();
    }, []);

    console.log("Provider");
    return (
        <GlobalContext.Provider value={{ posts, addPost, deletePost }}>
            <div className={styles.cont}>
                {children}
            </div>
        </GlobalContext.Provider>
    );
}
export default CustomProvider;


// [
//   {
//     "title": "Hello",
//     "text": "description",
//     "id": "1"
//   },
// ]  