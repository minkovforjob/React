import UserContext from "../../context";
import { useState } from "react";

function UserProvider({ children }) {
    const [isRegistered, setIsRegistered] = useState(false);
    const [userData, setUserData] = useState({});

    const loginUser = (data) => {
        setUserData(data);
        setIsRegistered(true);
    }
    // по заданию если разлогинился, то и регистрация удалилась
    const logoutUser = () => {
        setIsRegistered(false);
        setUserData({});
    }
    return (
        <UserContext.Provider value={{ isRegistered, userData, loginUser, logoutUser }}>
            {/* //все что в тебя поместят, отрисуй на экране */}
            {children}
        </UserContext.Provider>
    );
}
export default UserProvider;
