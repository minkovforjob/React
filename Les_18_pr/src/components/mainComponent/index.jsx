import RegistrationForm from "../registrationForm";
import UserProfile from "../userProfile";
import { useContext } from "react";
import UserContext from "../../context";

function MainComponent() {
    const { isRegistered } = useContext(UserContext);
    return <div>{isRegistered ? <UserProfile /> : <RegistrationForm />}</div>;
}
export default MainComponent;