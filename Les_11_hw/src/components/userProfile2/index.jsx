import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import axios from 'axios';


function UserProfile() {
    const [user, setUser] = useState({});
    const BASE_URL = "https://randomuser.me/api";
    const [loading, setLoading] = useState(true);

    async function fetchUser() {
        // console.log("ШАГ 1 — qqqqqq");
        try {
            setLoading(true);
            const response = await axios.get(BASE_URL);
            // console.log("ШАГ 2 — wwwww");
            setUser(response.data.results[0]);
            console.log([response.data.results[0]]);
        }
        catch (error) {

            console.error(error);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        // console.log("вызов fetchUser");
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUser();
    }, []);
    // console.log(user.name);


    return (
        <div >
            {loading ? <p className={styles.load}>Loading...</p> :
                <div className={styles.cont}>
                    <img src={user.picture.medium} alt="Foto" />
                    <h4>{user.name.last} {user.name.first}</h4>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>

                    <button onClick={fetchUser}>Next user</button>
                </div>}
        </div>);
}
export default UserProfile;
