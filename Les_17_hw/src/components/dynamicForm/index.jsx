import { useForm } from "react-hook-form";
import styles from "./styles.module.css";

const rules = {
    required: "Field is required!",
    minLength: { value: 2, message: "Field should consist of at least two characters" },
    maxLength: { value: 15, message: "Field shouldn't consist of more than 15 characters" },
};

function DynamicForm() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: { firstField: "", secondField: "" },
        shouldUnregister: true,
    });

    const sendData = (data) => {
        console.log("send data", data);
    };

    const firstFieldValue = watch("firstField") ?? "";
    const showSecondField = firstFieldValue.length >= 2 && firstFieldValue.length <= 15;

    return (
        <form className={styles.form} onSubmit={handleSubmit(sendData)}>
            <label htmlFor="firstField">First Field</label>
            <input id="firstField" type="text" {...register("firstField", rules)} />
            {errors.firstField && <p className={styles.error}>{errors.firstField.message}</p>}

            {showSecondField && (
                <>
                    <label htmlFor="secondField">Second Field</label>
                    <input id="secondField" type="text" {...register("secondField", rules)} />
                    {errors.secondField && <p className={styles.error}>{errors.secondField.message}</p>}
                </>
            )}

            <button type="submit">send</button>
        </form>
    );
}

export default DynamicForm;