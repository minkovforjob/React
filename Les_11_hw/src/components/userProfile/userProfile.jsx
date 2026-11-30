
import { useEffect, useState } from "react";
import axios from 'axios';


function UserProfile() {
    const [user, setUser] = useState({});
    const BASE_URL = "https://randomuser.me/api";



    async function fetchUser() {
        console.log("ШАГ 1 — ффффффф");
        try {
            const response = await axios.get(BASE_URL);
            console.log("ШАГ 2 — ффффф");
            setUser(response.data.results[0]);
            console.log("ШАГ 3 — фффффо");
            // гляну через консоль в каком виде получаю данные
            // console.log("function fetchUser:");
            // console.log(response.data);
            // console.log(response.data.results[0]);
            // console.log(JSON.stringify(response.data.results[0], null, 2));
            // console.log(response.data.results[0].name);
            // console.log("123");
        }
        catch (error) {
            console.log("function fetchUser - catch");
            console.error(error);
        }


    }

    useEffect(() => {
        console.log("вызов fetchUser");
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUser();
    }, []);
    return (
        <div>
            <h1>Hello</h1>
            <p>ФФФФФФФ</p>
        </div>);
}
export default UserProfile;

