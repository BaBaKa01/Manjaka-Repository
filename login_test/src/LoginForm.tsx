import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import InputField from "./components/InputField";
import Button from "./components/Button";
import useNotification from "./components/NotificationContainer";
import "./assets/style.css";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
    const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });
    
    // Watch email and password fields
    const email = watch("email", "");
    const password = watch("password", "");

    const { addNotification, NotificationStack } = useNotification();

    const navigate = useNavigate();

    const onSubmit = async (data: LoginFormData) => {
    try {
            const response = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
            });

            if (response.ok) {
            const result = await response.json();
            localStorage.setItem("token", result.token);
            localStorage.setItem("userEmail", result.email);

            addNotification(`Login successful! Welcome ${result.email}`, "success");
            console.log("JWT token:", localStorage.getItem("token"));
            console.log("Logged user email:", localStorage.getItem("userEmail"));

            // Redirect after 0.5s to let the notification show
            setTimeout(() => {
                navigate("/dashboard");
            }, 500);

            } else {
            addNotification("Invalid credentials", "error");
            }
        } catch (error) {
            console.error(error);
            addNotification("Server error", "error");
        }
    };


    return (
        <>
        <form onSubmit={handleSubmit(onSubmit)} className="form-container">
            <h2>Login</h2>
            <InputField label="Email" type="email" placeholder="Enter your email" register={register("email")} error={errors.email} />
            <InputField label="Password" type="password" placeholder="Enter your password" register={register("password")} error={errors.password} />
            <Button type="submit" isLoading={isSubmitting} disabled={!email || !password}>
            Login
            </Button>

        </form>

        <NotificationStack />
        </>
    );
}
