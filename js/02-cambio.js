// Traccia 02 · Il cambio in aeroporto
// La consegna è nel README, alla voce "02 · Il cambio in aeroporto".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                "calcolaDollariRicevuti"
  Di quali dati ha bisogno?     "ho bisogno di sapere il numero di euro che voglio cambiare"
  Deve restituire qualcosa?     "mi deve restutuire i dollari"
  Di che tipo?                  "Numero"

  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"


function calcolaDollariRicevuti(Numero, tasso, Commissione) {
  if (Numero < Commissione) {
    return 0
  }
  else {
    const Conversione = (Numero - Commissione) * tasso  //10-5 = 5*1.08 = 5.4
    return Conversione
  }
}



const Euro = 100
const Commissione = 5
const Tasso = 1.08


const CoversioneInDollari = calcolaDollariRicevuti(Euro, Tasso, Commissione)
console.log(CoversioneInDollari.toFixed(2))


