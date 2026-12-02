import styles from "./styles.module.css";
function Post({ data }) {
    return (
        <div className={styles.cont}>
            <h4>{data.id}.  {data.title}</h4>
            <p>{data.body}</p>
        </div>);
}
export default Post;