// Traccia 04 · Dal voto al giudizio
// La consegna è nel README, alla voce "04 · Dal voto al giudizio".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                             "TrovaGiudizio"
  Di quali dati ha bisogno?                   "Del Voto in entrata"            
  Deve restituire qualcosa?                   "Restituisce una stringa per valutazione" if else if
  Di che tipo?                                "Stringa"
  
  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

function TrovaGiudizio(Voto) {

  if (Voto < 1 || Voto > 10) {
    return "Voto non valido"
  }

  else {
    if (Voto < 5) {
      return "Gravemente insufficiente"
    }

    else if (Voto < 6) {
      return "Insufficiente"

    }

    else if (Voto < 7) {
      return "Sufficiente"
    }

    else if (Voto < 8) {
      return "Buono"
    }

    else {

      return "Ottimo"

    }

  }
}

console.log(TrovaGiudizio(7.9))
console.log(TrovaGiudizio(4.5))
console.log(TrovaGiudizio(9))
console.log(TrovaGiudizio(-3))
console.log(TrovaGiudizio(6.5)) 