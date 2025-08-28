// The newsEvent object continuously emits three different events: newsEvent, breakingNews and error.
// Attach event listeners for each event and log out their data.

import { EventEmitter } from "node:events";

function createNewsFeed() {
  const emitter = new EventEmitter();

  setInterval(() => {
    emitter.emit("newsEvent", "News: A thing happened in a place.");
  }, 1000);

  setInterval(() => {
    emitter.emit("breakingNews", "Breaking news! A BIG thing happened.");
  }, 4000);

  setTimeout(() => {
    emitter.emit("error", new Error("News feed connection error"));
  }, 5000);

  return emitter;
}

const newsFeed = createNewsFeed();

// Attach event listeners
//on è un metodo di EventEmitter che serve per ascoltare un tipo specifico di evento. Quando quell’evento viene emesso, il codice all’interno della funzione viene eseguito.
// Ascolta l'evento "newsEvent". Quando viene emesso (emitter.emit("newsEvent", "...")), stampa il messaggio associato.

newsFeed.on("newsEvent", (data) => {
  console.log(`newsEvent: ${data}`);
});

newsFeed.on("breakingNews", (data) => {
  console.log(`breakingNews: ${data}`);
});

newsFeed.on("error", (err) => {
  console.error(`ERROR: ${err.message}`);
});
