import AuthLayout from "../layouts/AuthLayout";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { LoginPayload } from "../types/Auth";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Eye, EyeOff } from "lucide-react";
import socket from "../socket";
import GoogleAuth from "../components/GoogleAuth";


const Login: React.FC = () => {
    const { login, isLoading } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState<LoginPayload>({
        userName: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await login(formData);
            console.log("Login response", res);
            if (!res.success) {
                console.log("Login failed", res);
                toast.error("Login failed!");
                return;
            }
            localStorage.setItem("userId", res.user.id);
            toast.success(res.success || "Login successful!");
            socket.connect();
            navigate("/");
        } catch (err: any) {
            console.error("Login error", err);
            const message = err?.response.data.msg || "Login failed!";
            toast.error(message);
        }
    };




    return (
        <AuthLayout>

                {isLoading ? (
                    <Spinner />
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="Username">Username</label>
                <input id="Username" type="text"
                                name="userName"
                                autoComplete="username"
                                required
                                placeholder="Your username"
                                value={formData.userName}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700 text-sm transition-all duration-200"
                            />
                        </div>
                        <div className="relative">
                            <label htmlFor="Password">Password</label>
                <input id="Password" type={showPassword ? "text" : "password"}
                                name="password"
                                required
                                autoComplete="current-password"
                                placeholder="Your password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700 text-sm pr-10 transition-all duration-200"
                            />
                            <button
                                type="button" aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-3 bottom-0 h-12  text-gray-500 hover:text-gray-700 focus:outline-none transition-colors duration-200"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition-all duration-200 text-sm font-medium shadow-sm hover:shadow-md disabled:bg-indigo-300 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Logging in..." : "Sign in"}
                        </button>
                    </form>
                )}

                <p className="text-center text-sm mt-5 text-gray-600">
                    Don’t have an account?{" "}
                    <Link to="/signup" className="text-indigo-500 hover:underline font-medium">
                        Register
                    </Link>
                </p>

                
                <GoogleAuth />
            </AuthLayout>
    );
};

export default Login;