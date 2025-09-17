import jwt from "jsonwebtoken";
const {SECRET} = process.env;

const firmaToken = (user) => {
    const payload = {
        email: user.email //oggetto che può contenere anche altri dati; in questo caso firmiamo solo l'email. Cercare di non mettere dati sensibili nel token, perché possono essere decriptati
    }
    return jwt.sign(payload, SECRET, {expiresIn: "1h"}) //metodo sign di JWT ritorna un token numerico lunghissimo con header, payload come corpo centrale e ultima parte con firma. Accetta 3 parametri: payload, chiave segreta presa dal file .env, e un oggetto di configurazione con diverse chiavi, per esempio per definire la durata del token
}

export default firmaToken