import React, { useState } from "react";
import { IoMailOutline } from "react-icons/io5";
// import {useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";
import { useDarkMode } from "../components/DarkModeContext";
import {DarkModeToggle} from "../components/DarkModeToggle";
export default function ForgotPassword() {

    const [form, setForm] = useState({
        email: "",
    });

    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    // const navigation = useNavigate();
    const { darkMode, setDarkMode } = useDarkMode();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        setFormErrors({ ...formErrors, [name]: "" });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const errors: Record<string, string> = {};

        if (!form.email.includes("@")) {
            errors.email = "Please enter a valid email address.";
        }

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: form.email }),
            });

            const data = await res.json();

            if (!res.ok) {
                setFormErrors({ email: data.message || "İşlem başarısız." });
                return;
            }

            console.log("Şifre sıfırlama:", data.message);
            alert("Eğer bu e-posta kayıtlıysa, sıfırlama talimatı gönderilmiştir.");
        } catch (err) {
            console.error(err);
            alert("Sunucu hatası!");
        }
    };

    return (
        <div className="page-wrapper">
            <main className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white flex items-center justify-center">
                {/* DARK MODE TOGGLE BUTONU */}
                <DarkModeToggle></DarkModeToggle>
                <div>
                    <div className="text-center justify-center py-10">
                        <h2 className="text-5xl font-bold">Forgot Password</h2>
                    </div>
                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg w-[500px]">
                        <form onSubmit={handleSubmit} className="p-8 space-y-4">
                            {/* Email */}
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF00FF]">
                                    <IoMailOutline />
                                </span>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full p-2 pl-10 border rounded dark:bg-gray-700 dark:text-white"
                                />
                                {formErrors.email && <p className="text-sm text-red-500">{formErrors.email}</p>}
                            </div>

                            <button type="submit" className="w-full py-2 bg-black dark:bg-purple-600 text-white rounded hover:bg-gray-800 dark:hover:bg-purple-700">
                                Reset Password
                            </button>

                            <p className="text-center text-sm">
                                Already have an account? <Link to="/" className="font-bold dark:text-purple-300">Log in</Link>{/*login sayfasına geçer.*/}
                            </p>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
