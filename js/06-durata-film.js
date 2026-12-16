// Traccia 06 · La durata del film
// La consegna è nel README, alla voce "06 · La durata del film".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                "Formatta durata"
  Di quali dati ha bisogno?      "Durata del film in minuti, es: 90 minuti = 1 ora e 30 minuti"
  Deve restituire qualcosa?      " il numero di minuti in ore"
  Di che tipo?                   "stringa"

  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

function FormattaDurata(MinutiTotali) {
  const Ore = Math.floor(MinutiTotali / 60)  //1 perche arrotonda per difetto
  const Minuti = MinutiTotali % 60   //resto 10

  if (Ore === 0) {
    return `${Minuti} Minuti`
  }

  let ParolaOre = "Ore"


  if (Ore === 1) {
    ParolaOre = "Ora"
  }

  if (Minuti === 0) {
    return `${Ore} ${ParolaOre}`
  }
  return `${Ore} ${ParolaOre} e ${Minuti} minuti`
}


console.log(FormattaDurata(50))





const DurataFilm = 70



