import { useForm } from "react-hook-form";
import UserContext from "../../context";
import { useContext } from "react";
function RegistrationForm() {
    const { loginUser } = useContext(UserContext);
    const { register,
        handleSubmit,
        // reset,
        formState: { errors },
    } = useForm();
    return (
        <form onSubmit={handleSubmit(loginUser)}>
            <div>
                <label>Login:</label>
                <input type="text"
                    {...register("login", {
                        required: { value: true, message: "Login is required!" },
                    })}
                />
                {errors.login && <p>{errors.login.message}</p>}
            </div>
            <div>
                <label>Email:</label>
                <input type="text"
                    {...register("email", {
                        required: { value: true, message: "Email is required!" },
                        pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Invalid email format",
                        },
                    })}
                />
                {errors.email && <p>{errors.email.message}</p>}
            </div>
            <div>
                <label>Password:</label>
                <input type="password"
                    {...register("password", {
                        required: { value: true, message: "Password is required!" },
                        minLength: { value: 6, message: "Min 6 characters" },
                    })}
                />
                {errors.password && <p>{errors.password.message}</p>}
            </div>
            <button type="submit">Register</button>
        </form>)

}
export default RegistrationForm;