import User from "../models/User.js";//Kullanıcıları MongoDB'de temsil eden model.
import bcrypt from "bcryptjs";//Şifreleri güvenli şekilde hashlemek (şifrelemek) için kullanılır.
import jwt from "jsonwebtoken";//Kullanıcıya JWT (JSON Web Token) üretip kimlik doğrulaması sağlar.
import nodemailer from "nodemailer";//Kullanıcıya e-posta gönderimi yapabilmek için kullanılır

export const signUp = async (req, res) => {
    try {
        const { email, password, UserName } = req.body;//req.body'den gelen kullanıcı bilgileri ayrıştırılır.

        if (!email || !password || !UserName) {
            return res.status(400).json({ message: "Email, UserName ve password zorunlu." });
        }

        // // Şifre kontrolü
        const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if (!strongPassword.test(password)) {
            return res.status(400).json({ message: "Şifre yeterince güçlü değil" });
        }//En az 1 büyük harf - En az 1 rakam - En az 1 özel karakter - Minimum 8 karakter

        //Aynı e-posta veya kullanıcı adı varsa kullanıcı oluşturulmaz.
        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            // Eğer kullanıcı zaten varsa ama Google ile kaydolmuşsa
            if (!existingEmail.password || existingEmail.googleId) {
                return res.status(400).json({ message: "Bu e-posta ile Google üzerinden kayıt olmuşsunuz. Lütfen Google ile giriş yapın." });
            }

            return res.status(400).json({ message: "E-posta zaten kayıtlı." });
        }

        const existingUserName = await User.findOne({ UserName });
        if (existingUserName) return res.status(400).json({ message: "Kullanıcı adı zaten kayıtlı." });
        //Şifre, bcrypt ile hashlenir. 10 değeri salt rounds sayısıdır; ne kadar yüksekse o kadar güvenli ama yavaş.
        const hashedPassword = await bcrypt.hash(password, 10);
        //Yeni kullanıcı veritabanına kaydedilir.
        const newUser = await User.create({ email, password: hashedPassword, UserName });
        //Kullanıcıya 1 saat geçerli bir JWT token oluşturulur. Bu token istemci tarafında saklanır ve sonraki isteklerde kullanılır.
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(201).json({ token, user: { id: newUser._id, email: newUser.email, UserName: newUser.UserName } });
    } catch (error) {
        if (error.code === 11000) {
            const field = Object.keys(error.keyValue)[0];
            return res.status(400).json({ message: `${field} zaten kullanımda.` });
        }

        res.status(500).json({ message: "Kayıt yapılamadı.", error: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { UserName, password, email } = req.body;

        let user;
        if (UserName) { //Kullanıcı adı varsa onunla, yoksa e-postayla kullanıcı aranır.
            user = await User.findOne({ UserName });
        } else if (email) {
            user = await User.findOne({ email });
        } else {
            return res.status(400).json({ message: "Giriş için UserName veya email gerekli." });
        }

        if (!user) return res.status(401).json({ message: "Giriş bilgileri hatalı." });

        //Girilen şifre, kayıtlı hash ile karşılaştırılır. Uyuşmazsa hata dönülür.
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Giriş bilgileri hatalı." });
        //Token oluşturulur
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ token, user: { id: user._id, email: user.email, UserName: user.UserName } });
    } catch (error) {
        res.status(500).json({ message: "Giriş başarısız.", error: error.message });
    }
};

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});
export const forgotPassword = async (req, res) => { //Şifre sıfırlama bağlantısı içeren mail gönderir.
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ message: "Email gerekli." });
        //Kullanıcı e-postaya göre aranır. Yoksa hata dönülür.
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı." });

        // Şifre sıfırlamak için bir link oluşturulur. Bu linkte kullanıcının ID'si vardır.
        const resetLink = `${process.env.CLIENT_URL}/reset-password/${user._id}`;

        // E-posta gönderilir. İçinde tıklanabilir bir sıfırlama bağlantısı yer alır.
        await transporter.sendMail({
            from: `"Şifre Sıfırlama" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Şifre Sıfırlama Bağlantısı",
            html: `<p>Şifrenizi sıfırlamak için aşağıdaki bağlantıya tıklayın:</p>
                   <a href="${resetLink}">${resetLink}</a>`,
        });

        res.json({ message: "Şifre sıfırlama bağlantısı e-posta ile gönderildi." });
    } catch (error) {
        res.status(500).json({ message: "Şifre sıfırlama başarısız.", error: error.message });
    }
};
export const resetPassword = async (req, res) => {
    try {
        const { id } = req.params;
        const { password } = req.body;

        console.log("Gelen ID:", id);
        console.log("Yeni şifre:", password);

        if (!password) {
            return res.status(400).json({ message: "Yeni şifre gerekli." });
        }

        const user = await User.findById(id);
        console.log("Kullanıcı bulundu mu:", user ? "Evet" : "Hayır");

        if (!user) {
            return res.status(404).json({ message: "Kullanıcı bulunamadı." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;

        const savedUser = await user.save();
        console.log("Kayıt sonucu:", savedUser);

        res.json({ message: "Şifre başarıyla güncellendi." });
    } catch (error) {
        console.error("Şifre güncelleme HATASI:", error.message);
        res.status(500).json({
            message: "Şifre güncelleme işlemi başarısız.",
            error: error.message,
        });
    }
};