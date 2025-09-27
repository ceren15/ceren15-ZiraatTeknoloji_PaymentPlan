import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoPersonOutline } from "react-icons/io5";
import { IoIosLock, IoIosUnlock } from "react-icons/io";
import { Link } from "react-router-dom";
import { useDarkMode } from "../components/DarkModeContext";
import { DarkModeToggle } from "../components/DarkModeToggle";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../services/api";

export default function Login() {
    const { darkMode } = useDarkMode();
    const navigate = useNavigate();

    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    const [showPassword, setPassword] = useState(false);
    const [form, setForm] = useState({
        UserName: "",
        password: "",
    });

    // Giriş bilgileri değiştiğinde formu güncelle
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        setFormErrors((prev) => ({ ...prev, [name]: "" }));
    };

    // Giriş formu gönderildiğinde çalışır
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const errors: Record<string, string> = {};

        if (!form.password || form.password.length < 8) {
            errors.password = "Şifre en az 8 karakter olmalıdır.";
        }

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

// API çağrısı
        try {
            const data = await loginUser({
                UserName: form.UserName,
                password: form.password,
            });

            if (!data.token) {
                const safeErrorMessages = ["Kullanıcı bulunamadı", "Şifre yanlış", "Giriş başarısız"];
                const errorMessage = safeErrorMessages.includes(data.message) ? data.message : "Giriş başarısız.";
                setFormErrors({ password: errorMessage });
                return;
            }

            localStorage.setItem("token", data.token);
            alert("Giriş başarılı!");
            navigate("/payment");
        } catch (err) {
            console.error(err);
            alert("Sunucu hatası!");
        }
    };

    // Şifre görünürlüğünü değiştir
    const togglePasswordVisibility = () => setPassword((prev) => !prev);

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white flex items-center justify-center">
            <DarkModeToggle />
            <div>
                <div className="text-center py-5">
                    <h2 className="text-5xl font-bold">LOGIN</h2>
                    <h1 className="mt-3">Welcome to the Payment Plan System</h1>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg flex divide-x divide-gray-300 dark:divide-gray-600 w-[800px]">
                    {/* Sol taraf - form */}
                    <form onSubmit={handleSubmit} className="w-1/2 p-8 space-y-4">
                        {/* UserName */}
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF00FF]">
                                <IoPersonOutline />
                            </span>
                            <input
                                type="text"
                                name="UserName"
                                value={form.UserName}
                                onChange={handleChange}
                                placeholder="Your ID Number"
                                className="w-full p-2 border rounded pl-10 bg-white dark:bg-gray-700 dark:text-white"

                            />
                            {formErrors.UserName && <p className="text-sm text-red-400">{formErrors.UserName}</p>}
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF00FF]">
                                <IoIosLock />
                            </span>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                className="w-full p-2 border rounded pr-10 pl-10 bg-white dark:bg-gray-700 dark:text-white"
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute right-3 top-3.5 text-sm text-gray-500 text-[#FF00FF]"
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>

                        <div className="flex justify-between text-sm">
                            <label>
                                <input type="checkbox" className="mr-2" /> Remember me
                            </label>
                            <Link to="/forgotPassword" className="text-black dark:text-white hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="bg-black dark:bg-purple-600 text-white w-full py-2 rounded hover:bg-gray-800 dark:hover:bg-purple-700"
                        >
                            Log in
                        </button>

                        <p className="text-center text-sm">
                            Create an account{" "}
                            <Link to="/signUp" className="text-black dark:text-purple-300 font-bold">
                                Sign Up
                            </Link>
                        </p>
                    </form>

                    {/* Arayüz ayracı */}
                    <div className="flex items-center justify-center w-px bg-gray-300 dark:bg-gray-600 relative">
                        <span className="absolute -left-3 top-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 px-2 text-black dark:text-white">
                            or
                        </span>
                    </div>

                    {/* Sağ taraf - sosyal medya */}
                    <div className="w-1/2 p-8 flex flex-col justify-center space-y-4">
                        <button
                            onClick={() => {
                                window.location.href = "http://localhost:5000/api/auth/google";
                            }}
                            className="flex items-center justify-center border p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                        >
                            <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5 mr-2" />
                            Continue with Google
                        </button>
                        <button className="flex items-center justify-center border p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white">
                            <img src="/icons8-apple-500.svg" alt="Apple" className="w-5 h-5 mr-2" />
                            Continue with Apple
                        </button>
                        <button
                            onClick={() => {
                                window.location.href = "http://localhost:5000/api/auth/facebook";
                            }}
                            className="flex items-center justify-center border p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                        >
                            <img src="/icons8-facebook.svg" alt="Facebook" className="w-5 h-5 mr-2" />
                            Continue with Facebook
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
