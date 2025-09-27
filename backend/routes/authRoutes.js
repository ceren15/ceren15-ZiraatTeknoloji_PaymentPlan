const express = require("express");
const router = express.Router();
const passport = require("passport");
const FacebookStrategy = require('passport-facebook').Strategy;
const { login, signUp, forgotPassword, resetPassword } = require("../controllers/authController");
// HTTP isteklerini (request) işleyen controller
router.post("/login", login);
router.post("/signUp", signUp);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:id", resetPassword);

// 🔐 Google OAuth Giriş
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
    "/google/callback",
    passport.authenticate("google", {
        failureRedirect: `${process.env.CLIENT_URL}/login`,
        session: true,
    }),
    (req, res) => {
        // Başarılı giriş sonrası frontend'e yönlendir
        res.redirect(`${process.env.CLIENT_URL}/payment`);
    }
);
module.exports = router;
//req.params.id ile gelen kullanıcı ID’si alınır, yeni şifre kaydedilir.