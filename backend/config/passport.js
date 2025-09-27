import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/User.js";
import dotenv from "dotenv";
import crypto from "crypto";

dotenv.config();

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "http://localhost:5000/api/auth/google/callback",
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                let user = await User.findOne({ googleId: profile.id });

                if (user) {
                    return done(null, user);
                }

                // 👇 Bu kısım e-posta kayıtlıysa sadece googleId ekler
                user = await User.findOne({ email: profile.emails[0].value });

                if (user) {
                    user.googleId = profile.id;
                    await user.save();
                    return done(null, user);
                }

                // 👇 Bu kısım e-posta da kayıtlı değilse yeni kullanıcı oluşturur
                const randomPassword = crypto.randomBytes(20).toString("hex");

                const newUser = await User.create({
                    googleId: profile.id,
                    email: profile.emails[0].value,
                    UserName: profile.displayName.replace(/\s/g, "") + Math.floor(Math.random() * 1000),
                    password: randomPassword,
                });

                return done(null, newUser);
            } catch (err) {
                return done(err, null);
            }
        }
    )
);

// Session işlemleri
passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
});
