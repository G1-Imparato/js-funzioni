// Traccia 07 · I giorni del mese
// La consegna è nel README, alla voce "07 · I giorni del mese".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                                       "contaGiorniDelMese"
  Di quali dati ha bisogno?                             "riceve un numero da uno a 12"
  Deve restituire qualcosa?                             " restituisce il nomero gi giorni di quel mese tra 1 e 12 "
  Di che tipo?                                          "numerico"

  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

function contaGiorniDelMese(Mese) {
  const Giorno = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

  if (Mese < 1 || Mese > Giorno.length) {
    return 0
  }
  return Giorno[Mese - 1]
}

const Mese = 12
console.log(contaGiorniDelMese(Mese))

