import styles from "./styles.module.css";
function EventDetails({ objEvent }) {
    return (
        <div className={styles.cont}>
            <h1>{objEvent.Name}</h1>
            <p>{objEvent.Date}</p>
            <p>{objEvent.Place}</p>
        </div>
    );
}
export default EventDetails;
