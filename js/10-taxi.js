// Traccia 10 · Il taxi di notte
// La consegna è nel README, alla voce "10 · Il taxi di notte".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                                     "VerificaOraNotturna"
  Di quali dati ha bisogno?                           ha biosgno di sapere  che ora è (da mezanotte alle 5 comprese è notte)
  Deve restituire qualcosa?                           "restitiusce (true se notte) e (false se giorno)
  Di che tipo?                                        booleano, true o  false

  Come si chiama?                                     "CalcolaTotaleCorsa"
  Di quali dati ha bisogno?                           ha bisogno di sapere il (prezzo base), (l'ra di partenza) (l'ora di arrivo)
  Deve restituire qualcosa?                           "restitiusce (true se notte) e (false se giorno) 
  Di che tipo?                                        booleano, true o  false




  STEPS
  1 - dichiaro la funzione Verificaoranotturna, che riceve un ora, se quest'ora è compresa tra 0 - 5(incluso mi restitusice "true" altrimenti false
  2 - dichiaro la seconaa funzione, CalcoTotaleCorsa, che riceve prezzo base, ora di partenza, ora di arrivo,
     all'interno faccio : prima cosa, richiamo la prima funzione e valuto se l' ora di partenza o l'ora di arrivo nono true, se sono true, faccio +5 euro al prezzo iniziale,
     se false, non ce la sovrattassa.
     alla fine retitusico il totale. ES: 20 €, dalle 22 alle 23 → 20 
*/

// # Le funzioni


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

function VerificaOraNotturna(Ora) {
  if (Ora >= 0 && Ora <= 5) {
    return true
  }
  else {
    return false
  }
}


function CalcolaTotaleCorsa(PrezzoBase, OraArrivo, OradiPrtenza) {
  const OraDiArrivo = VerificaOraNotturna(OraArrivo)
  const OraDiPartenza = VerificaOraNotturna(OradiPrtenza)
  if (OraDiArrivo === true || OraDiPartenza === true) {
    return PrezzoBase + 5
  }
  else {
    return PrezzoBase
  }
}



console.log(CalcolaTotaleCorsa(10, 12, 14))
console.log(CalcolaTotaleCorsa(10, 0, 3))
console.log(CalcolaTotaleCorsa(10, 23, 1))
console.log(CalcolaTotaleCorsa(10, 4, 6))