import { useForm } from "react-hook-form";

const noteFormValidation = {
    title: {
        required: { value: true, message: "Title required!" },
        minLength: {
            value: 2,
            message: "Title should consist of at least two letters",
        },
        maxLength: {
            value: 50,
            message: "Title shouldn't consist of more then 50 letters",
        },
        pattern: {
            value: /^[A-Za-z]+$/i,
            message: "Invalid username",
        },
    },
    text: {
        required: { value: true, message: "Text is required!" },
        minLength: {
            value: 2,
            message: "Text should consist of at least two letters",
        },
        maxLength: {
            value: 200,
            message: "Text shouldn't consist of more then 200 letters",
        },
        pattern: {
            value: /^[A-Za-z]+$/i,
            message: "Invalid username",
        },
    },

};
function NoteForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const sendData = (data) => {
        console.log("send data", data)
    }
    return (
        <form onSubmit={handleSubmit(sendData)}>
            <label htmlFor="title">Title</label>
            <input
                id="title"
                type="text"
                {...register("title", noteFormValidation.title)}
            />
            {errors.title && <p>{errors.title.message}</p>}
            <label htmlFor="text">Text</label>
            <input
                id="text"
                type="text"
                {...register("title", noteFormValidation.text)}
            />
            {errors.text && <p>{errors.text.message}</p>}
            <button type="submit">create</button>
        </form>);
}
export default NoteForm;


//Les17
// function RegistrationForm() {


//     const sendData = (data) => {
//         console.log("send data", data)
//     }
//     return
// }
// export default RegistrationForm;