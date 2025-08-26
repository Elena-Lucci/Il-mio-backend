// Importa il modulo HTTP di Node.js
import { createServer } from 'http';

// Crea il server
const server = createServer((req, res) => {
    const responseBody = JSON.stringify({ location: "Mars" });

    //Creo un oggetto JavaScript { location: "Mars" }, lo converto in stringa JSON con JSON.stringify() e salvo il risultato in responseBody. Questo è ciò che il server invierà nel corpo della risposta http.
    
    res.statusCode = 200; 
    //codice richiesta completata con successo

    res.setHeader('Content-Type', 'application/json'); 
    //Imposta un’intestazione HTTP chiamata Content-Type a application/json: cioè indico al browser o client che il contenuto è di tipo JSON, sennò magari lo interpreta come html o testo semplice

    res.setHeader('Content-Length', Buffer.byteLength(responseBody));
    //Calcola quanti byte occupa la stringa responseBody e imposta l’intestazione Content-Length con quel valore. Buffer è una classe integrata in Node.js usata per: gestire dati binari (raw) direttamente nella memoria, senza convertirli in stringhe.
    // PERCHE' SERVE? Aiuta il client (come curl, browser, o Postman) a sapere quanto leggere dal corpo della risposta. Ottimizza il trasferimento dati e previene errori.
    
    res.end(responseBody); 
    //Nessuna risposta (il JSON) viene inviata finché non chiami res.end(). Ciò termina la risposta http.
});

    server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});


//eseguo node server.js e poi in un altro terminale curl.exe --verbose http://localhost:3000. Tutto questo per vedere la risposta da terminale e non utilizzare Postman. CURL infatti è un programma da riga di comando usato per inviare richieste http e https per testare API, server e siti web direttamente da terminale. Devo mettere curl.exe se uso windows, sennò lo interpreta come alias di Invoke-WebRequest, usato in ambiente PowerShell, che non è multipiattaforma, ma si usa tipo in Linux.

//NB: ottengo Content-Length: 19 perché la stringa JSON {"location":"Mars"} ha 19 caratteri.