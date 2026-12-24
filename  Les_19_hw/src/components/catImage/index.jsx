import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import axios from 'axios';


function CatImage() {
    const [foto, setFoto] = useState("");
    const [error, setError] = useState("");
    const BASE_URL = "https://api.thecatapi.com/v1/images/search";
    const [loading, setLoading] = useState(true);

    async function fetchFoto() {
        try {
            setError("");
            setLoading(true);
            const response = await axios.get(BASE_URL);
            setFoto(response.data[0].url);
            console.log([response.data[0].url]);
        }
        catch (error) {
            console.error(error);
            setError("Не удалось загрузить картинку. Попробуйте ещё раз.");

        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchFoto();
    }, []);


    return (<div>
        <h1 className={styles.title}>Random cat</h1>
        {loading ? <p className={styles.load}>Loading...</p> :
            <div className={styles.cont}>
                {error && <p>{error}</p>}
                {!error && <img className={styles.image} src={foto} alt="Cat Foto" />}
                <button className={styles.btn} onClick={fetchFoto}>Load new image</button>
            </div>}
    </div>

    );
}
export default CatImage;


