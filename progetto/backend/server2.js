import express from "express"
import segni from "./signs.json" with {type: "json"}
const app = express()
const PORT = 3005
app.get("/", (req, res) =>{
    res.send("Il server è attivo correttamente")
})

app.listen(PORT, ()=> {
    console.log("Il server è attivo")
})

app.get("/:segno", (req, res) => {
    const {segno} = req.params;
    if (!segno){
        res.status(404).json({message: `Segno non trovato`})
    }
    else {
        const segnoTrovato = segni.find((x) => x.name_it.toLowerCase() === segno.toLocaleLowerCase())
        if(!segnoTrovato) {
            res.status(404).json({message: "Segno non trovato"})
        }
        res.json(segnoTrovato)
    }
})

app.get("/:elemento", (req,res) => {
    const {elemento} = req.params;
    const elementiTrovati = segni.filter((x) => x.element.toLowerCase() === elemento.toLowerCase());
    if(!elementiTrovati.length > 0){
        res.json(elementiTrovati) // output rischiesto: una stringa "segni di {elemento}: {segno1}, {segno2}, {segno3}"
    } else {
        res.status(404).json({error: "Nessun segno zodiale trovato"})
    }
})