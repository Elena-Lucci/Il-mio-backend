import express from 'express';
import multer, { diskStorage } from 'multer'; //multer è la libreria che permette di salvare file inviati tramite form multipart/form-data.
import { extname } from 'path'; //riporta l'estensione del path
import db from './db.js';  // importa la connessione al DB
import fs from 'fs';

// Creare un campo image nella tabella planets, permettere l’upload di un file immagine per ogni pianeta via POST /planets/:id/image, e salvare il percorso del file nel database.

const app = express();
const port = 3000;

// crea cartella uploads se non esiste
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
}

// Set up storage
const storage = diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads'); //// cartella dove salvare i file

    //, cb è una funzione di callback fornita da multer stesso: indica dove salvare il file (cb(null, 'uploads')-Il primo parametro serve per segnalare errori, se è null nessun errore) e con quale nome salvarlo (cb(null, 'planet-3.jpg')), che però è una hiave facoltativa.
  },
  filename: function (req, file, cb) {
    const ext = extname(file.originalname); // es: .jpg, .png
    cb(null, `planet-${req.params.id}${ext}`); // es: planet-3.jpg
  }
});

const upload = multer({ storage: storage }); //passo alla chiave storage la configurazione che abbiamo creato. ora è un middleware che metto nelle rotte in cui mi interessa che intervenga (vedi upload.single('image')) La chiave è image in questo caso. L'altro metodo di multer è array(per uploadare più files).

// Route: POST /planets/:id/image
app.post('/planets/:id/image', upload.single('image'), async (req, res) => {
  const planetId = req.params.id;
  const imagePath = req.file.path;

  try {
    await db.none(
      `UPDATE pianeti SET image=$2 WHERE id=$1`,
      [planetId, imagePath] //salvo il riferimento (collegamento), ma non salvo il file nel db.
    );
    res.status(200).json({ message: 'Image uploaded and path saved to DB.', path: imagePath });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

console.log(db);

app.use('/uploads', express.static('uploads')); //// serve immagini statiche: se carichi l’immagine, puoi vederla da browser con: http://localhost:3000/uploads/planet-3.jpg


app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
