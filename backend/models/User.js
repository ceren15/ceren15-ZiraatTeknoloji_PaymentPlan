// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: { type: String, required: false, unique: true },
    UserName: { type: String, required: true, unique: true },
    password: { type: String, required: false },
    googleId: { type: String, unique: true, sparse: true },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
/*
mongoose, MongoDB ile çalışmayı kolaylaştıran bir Node.js kütüphanesidir.
ORM (Object Relational Mapping) yerine, ODM (Object Document Mapper) olarak kullanılır.
Mongoose sayesinde MongoDB’deki koleksiyonlar için şemalar (schema) oluşturabilir, validasyonlar tanımlayabilir ve CRUD işlemleri yapabilirsin.

* ORM (Object Relational Mapping): ORM, ilişkisel veri tabanlarındaki verileri nesne yönelimli programlama dillerindeki nesnelerle eşleştiren bir tekniktir.
Bu sayede, geliştiriciler SQL sorguları yazmak yerine, nesnelerle doğrudan etkileşim kurarak veri tabanı işlemlerini gerçekleştirebilirler.
ORM'ler, veri tabanı bağımsızlığı, kod tekrarının azaltılması ve geliştirme hızının artırılması gibi avantajlar sağlar.

* ODM (Object Document Mapper): ODM, NoSQL belge veri tabanlarındaki verileri nesne yönelimli programlama dillerindeki nesnelerle eşleştiren bir tekniktir.
ORM gibi, ODM de veri tabanı işlemlerini daha kolay ve sezgisel hale getirir. ODM'ler, esneklik, ölçeklenebilirlik ve performans gibi avantajlar sunar.

Özetle, ORM ilişkisel veri tabanları için kullanılırken, ODM belge veri tabanları için kullanılır. Her iki teknik de,
veri tabanı işlemlerini basitleştirerek geliştirme süreçlerini hızlandırır.

CRUD işlemleri, oluşturma (Create), okuma (Read), güncelleme (Update) ve silme (Delete) işlemlerinin kısaltmasıdır.

{ timestamps: true } demek:
MongoDB dokümanına otomatik olarak şu iki alanı ekler:
createdAt: Belge ne zaman oluşturuldu?
updatedAt: Belge en son ne zaman güncellendi?
Bu alanlar özellikle loglama, sıralama ve kullanıcı aktivitesini izleme gibi durumlarda çok faydalıdır.

* */