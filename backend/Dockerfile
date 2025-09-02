# Usamos una imagen ligera de Node.js basada en Alpine
FROM node:20-alpine

# Establecemos el directorio de trabajo
WORKDIR /app

# Copiamos package.json y package-lock.json
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos el resto del código
COPY . .

# Exponemos el puerto 3001
EXPOSE 3001

# Comando para iniciar la app
CMD ["node", "index.js"]