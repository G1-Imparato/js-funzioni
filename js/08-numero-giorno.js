// Traccia 08 · Dal nome al numero del giorno
// La consegna è nel README, alla voce "08 · Dal nome al numero del giorno".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                                       "trovaNumeroGiorno"
  Di quali dati ha bisogno?                             "Devo ricevere una stringa" es: "lunedi", "martedi"
  Deve restituire qualcosa?                             "il numero della settimana es Lunedi:1" ecc
  Di che tipo?                                          "numerico"

  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"


const GiorniSettimana = ["lunedi", "martedi", "mercoledi", "giovedi", "venerdi", "sabato", "domenica"]



function trovaNumeroGiorno(Giorno) {
  for (let i = 0; i < GiorniSettimana.length; i++) {
    if (GiorniSettimana[i] === Giorno) {
      return i + 1
    }
  }
  return 0
}

console.log(trovaNumeroGiorno("lunedi"))





/*
function TrovaNumeroGiorno(Giorno) {
  const Indice = GiorniSettimana.indexOf(Giorno)
  if (Indice === -1) {
    return 0
  }
  return Indice + 1
}

console.log(TrovaNumeroGiorno("mercoledi"))

*/



