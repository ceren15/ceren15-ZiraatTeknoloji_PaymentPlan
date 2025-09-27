import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { IoMailOutline } from "react-icons/io5";
import { DarkModeToggle } from "~/components/DarkModeToggle";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const ResetPassword: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false); // 👈 yeni eklendi
    const [message, setMessage] = useState<string>("");

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/reset-password/${id}`, {
                password,
            });

            console.log("API cevabı:", response.data);

            setMessage(response.data.message || "Şifre başarıyla güncellendi.");
        } catch (err: any) {
            console.error("Şifre güncelleme hatası:", err);
            setMessage(
                err?.response?.data?.message || err?.message || "Bir hata oluştu."
            );
        }
    };

    return (
        <div className="page-wrapper">
            <main className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white flex items-center justify-center">
                <DarkModeToggle />
                <div>
                    <div className="text-center justify-center py-10">
                        <h2 className="text-5xl font-bold">Yeni Şifre Belirle</h2>
                    </div>
                    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg w-[500px]">
                        <form onSubmit={handleSubmit} className="p-8 space-y-4">
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF00FF]">
                                    <IoMailOutline />
                                </span>
                                <input
                                    type={showPassword ? "text" : "password"} // 👈 şifre görünürlüğü
                                    placeholder="Yeni şifre"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full p-2 pl-10 pr-10 border rounded dark:bg-gray-700 dark:text-white"
                                    required
                                />
                                {/* 👁 Şifre göster/gizle butonu */}
                                <button
                                    type="button"
                                    onClick={togglePasswordVisibility}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-2 bg-black dark:bg-purple-600 text-white rounded hover:bg-gray-800 dark:hover:bg-purple-700"
                            >
                                Şifreyi Güncelle
                            </button>
                        </form>
                        {message && (
                            <p className="mt-4 text-center text-sm text-green-600">
                                {message}
                            </p>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ResetPassword;
