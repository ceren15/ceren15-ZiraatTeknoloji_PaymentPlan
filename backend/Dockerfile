# Temel imaj olarak Node.js 20 kullan
FROM node:20

# Çalışma dizinini ayarla
WORKDIR /app

# Paket bilgilerini kopyala
COPY package*.json ./

# Bağımlılıkları yükle
RUN npm install

# Tüm proje dosyalarını kopyala
COPY . .

# Sunucu başlatma komutu
CMD ["npm", "run", "dev"]
