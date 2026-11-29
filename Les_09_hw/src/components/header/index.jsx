import Logo from "../../assets/icons/Logo.svg"
import "../../styles/style.css";

function Header() {
    return (
        <img src={Logo} alt="Logo" className="logo" />
    );
}
export default Header;