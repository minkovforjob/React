import { ADD_NOTE, DELETE_NOTE, UPDATE_NOTE } from "../actions";
const initialState = {
    notes: [
        { id: "1", title: "Title 1", text: "slksdlkfldkflkdsf" },
        { id: "2", title: "Title 2", text: "slksdlkfldkflkdsf" },
        { id: "3", title: "Title 3", text: "slksdlkfldkflkdsf" },
    ],
};
const noteReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_NOTE:
            return {
                ...state,
                notes: [
                    state.notes,
                    {
                        id: action.payload.id,
                        title: action.payload.title,
                        text: action.payload.text,
                    },
                ],
            };

        case DELETE_NOTE:
            return {
                ...state,
                notes: state.notes.filter((el) => el.id !== action.payload.id),

            };
        case UPDATE_NOTE:
            return {

            };
        default:
            return state;
    }
};
export default noteReducer;