const express = require("express");
const cors = require("cors");
//.env dosyasındaki ortam değişkenlerini projenin içinde kullanılabilir hale getirir.
const dotenv = require("dotenv");
// MongoDB ile bağlantı kurar.
const connectDB = require("./config/db");

// 💡 Passport ve oturum için gerekenler
const session = require("express-session");
const passport = require("passport");

dotenv.config();// .env dosyasındaki tüm değişkenleri process.env altına yükler.

const app = express();
const PORT = process.env.PORT || 5000; //Uygulamanın hangi port üzerinden çalışacağını belirler.

/*Tüm rotalar için CORS’u aktif eder. Frontend’in backend’e erişmesini sağlar. Varsayılan olarak tüm domain'lerden gelen istekleri kabul eder.*/
app.use(cors());

app.use(express.json()); // req.body verisini JSON olarak çözümlemeyi sağlar.

// Google
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
}));

connectDB(); // MongoDB veritabanına bağlantı kurulması.

// Passport başlat
require("./config/passport"); // Google Passport

app.use(passport.initialize());
app.use(passport.session());

app.use("/api/auth", require("./routes/authRoutes")); ///routes/authRoutes.js dosyasını kullanarak kullanıcı yetkilendirme rotalarını aktif eder.


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); //Express sunucusu belirtilen port üzerinden dinlemeye başlar.
