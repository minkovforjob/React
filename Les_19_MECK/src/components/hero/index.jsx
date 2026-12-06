// import CustomProvider from "./components/provider";
import CustomProvider from "../../provider";
// import styles from "./styles.module.css";
import PostList from "../postsList";
import PostNew from "../postNew";
function Hero() {
    return (
        <div>
            {/* <h2>Hero</h2> */}
            <CustomProvider>
                <PostList />
                <PostNew />
            </CustomProvider>

        </div >
    );
}
export default Hero;


