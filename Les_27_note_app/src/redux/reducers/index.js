import { ADD_NOTE, DELETE_NOTE, UPDATE_NOTE } from "../actions";
const initialState = {
    notes: [],
};
const noteReducer = (state = initialState, action) => {
    switch (action.type) {
        default:
            return state;
    }
};
export default noteReducer;