import styles from "./styles.module.css";
import { useState } from 'react';
import SeatSelector from "../seatSelector";
import EventDetails from "../eventDetails";

const objEvent = {
    Name: "Concert of the Year",
    Date: "20-12-2026",
    Place: "Olimpia Stadion"
}

const initialSeats = [
    { id: "1A", isTaken: false, isSelected: false },
    { id: "1B", isTaken: false, isSelected: false },
    { id: "1C", isTaken: false, isSelected: false },
    { id: "1D", isTaken: true, isSelected: false },
    { id: "1E", isTaken: false, isSelected: false },
    { id: "1F", isTaken: false, isSelected: false },
    { id: "1G", isTaken: true, isSelected: false },
    { id: "1H", isTaken: false, isSelected: false },
    { id: "1I", isTaken: false, isSelected: false },
];
function EventBooking() {
    const [seats, setSeats] = useState(initialSeats);

    function handleSeatClick(id) {
        setSeats(seats.map((el) => {
            if (el.id !== id) { return el; }
            else {
                if (el.isTaken) { console.log("schon isTaken"); return el; }
                else { return { ...el, isSelected: !el.isSelected } }
            }
        }
        ))
    }


    return (
        <div className={styles.cont}>
            <EventDetails objEvent={objEvent} />
            <SeatSelector seats={seats} handleSeatClick={handleSeatClick} />
        </div>
    );
}
export default EventBooking;

