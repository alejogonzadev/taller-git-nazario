const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true })

const requeridas = ['EMAIL_USER', 'EMAIL_PASS', 'SESSION_SECRET', 'PALABRA_CLAVE']
const faltantes = requeridas.filter((nombre) => !process.env[nombre])
if (faltantes.length > 0) {
    throw new Error('Faltan variables en el archivo .env: ' + faltantes.join(', '))
}

var config = {
    email:{},
    sesiones:{},
    modo: process.env.MODO || 'produccion'   //produccion, test
}

config.email.host = process.env.EMAIL_HOST || "smtp.gmail.com"
config.email.port = Number(process.env.EMAIL_PORT) || 587
config.email.user = process.env.EMAIL_USER
config.email.pass = process.env.EMAIL_PASS

config.sesiones.secret = process.env.SESSION_SECRET
config.sesiones.expiracion = 60000*5

if (config.modo == 'produccion'){
    config.bd = "FinalIbero06"
}
else{
    config.bd = "Prueba"
}
config.palabraclave = process.env.PALABRA_CLAVE
config.origins = [
    "http://localhost:4200",
    "http://localhost:9876"
]

module.exports.config = config