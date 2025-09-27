import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/login.tsx"), // → "/" yoluna denk gelir
    route("signUp", "pages/signUp.tsx"),
    route("forgotPassword", "pages/forgotPassword.tsx"),
    route("payment", "routes/protected/ProtectedPayment.tsx"), //korumalı versiyon yüklenecek
    route("reset-password/:id", "pages/resetPassword.tsx"),
] satisfies RouteConfig;
