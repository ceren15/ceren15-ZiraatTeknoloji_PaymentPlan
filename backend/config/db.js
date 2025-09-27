const mongoose = require("mongoose");

const connectDB = async () => {
    try {//process.env.MONGO_URI ifadesi, .env dosyasında tanımlı olan bağlantı string’ini çeker.
        await mongoose.connect(process.env.MONGO_URI);//veritabanına bağlanmak için kullanılır.
        console.log("MongoDB bağlantısı başarılı");
    } catch (err) {
        console.error("MongoDB bağlantı hatası:", err.message);
        process.exit(1);//err.message, hatanın kısa açıklamasını verir (örneğin "Authentication failed").
    }
};

module.exports = connectDB;//Bu fonksiyon dışa aktarılıyor.
