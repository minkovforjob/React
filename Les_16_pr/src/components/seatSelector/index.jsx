import styles from "./styles.module.css";

function SeatSelector({ seats, handleSeatClick }) {
    return (
        <div className={styles.cont}>
            {seats.map((el) => {
                let stateClass = styles.clUnSelected;
                if (el.isTaken) {
                    stateClass = styles.clTaken;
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


