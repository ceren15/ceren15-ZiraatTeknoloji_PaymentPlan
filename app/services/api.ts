// app/services/api.ts
const API_BASE_URL = "http://localhost:5000/api";

export const loginUser = async ({ UserName, password }: { UserName: string; password: string }) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ UserName, password }),
    });
    return res.json();
};

export const signUpUser = async ({ email, password, UserName }: { email: string; password: string; UserName: string }) => {
    const res = await fetch(`${API_BASE_URL}/auth/signUp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, UserName }),
    });
    return res.json();
};
