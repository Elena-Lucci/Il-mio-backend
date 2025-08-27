import { writeFile } from 'fs';

const content = 'Hello, this is a file written using fs.writeFile() with callback API!';

writeFile('output.txt', content, 'utf8', (err) => {
  if (err) {
    console.error('Error writing file:', err);
    return;
  }
  console.log('File written successfully!');
});

//Questo script usa il modulo core fs di Node.js per scrivere un file di testo (output.txt) utilizzando la funzione writeFile() con callback. Scrive il contenuto nel file output.txt. Se c’è un errore, lo stampa. Altrimenti conferma che il file è stato scritto con successo.