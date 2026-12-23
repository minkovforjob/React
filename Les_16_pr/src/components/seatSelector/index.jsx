import styles from "./styles.module.css";

function SeatSelector({ seats, handleSeatClick }) {
    return (
        <div className={styles.cont}>
            {seats.map((el) => {
                /** раскрашиваем места */
                let stateClass = styles.clUnSelected;
                /* занято */
                if (el.isTaken) {
                    stateClass = styles.clTaken;
                    /* выбрано мной */
                } else if (el.isSelected) {
                    stateClass = styles.clSelected;
                }

                return (
                    <button
                        key={el.id}
                        className={`${styles.seat} ${stateClass}`}
                        onClick={() => handleSeatClick(el.id)}
                    >
                        {el.id}
                    </button>
                );
            })}
        </div>
    );
}
export default SeatSelector;


