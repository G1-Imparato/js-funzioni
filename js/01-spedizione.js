// Traccia 01 · Lo stato della spedizione
// La consegna è nel README, alla voce "01 · Lo stato della spedizione".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                  "trovaStatoSpedizione"

  Di quali dati ha bisogno?        "del codice del collo"

  Deve restituire qualcosa?         "se (1) restituisco in elaborazione"
                                    "se  (2) restituisco spedito"
                                    " se (3) restituisco Consegnato"
                                    " se altro codice Stato sconosciuto"
  
    Di che tipo?                    "restituisce un valore di tipo stringa"



  STEPS
  1 - Dichiaro la funzione "trovaStatoSpedizione"
  2 - metto if else if else per confrontare i parametri
  3 -  C.Loggo i vari casi per verificarne il corretto funzionamento
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"



function TrovaStatoSpedizione(NumeroInput) {

  if (NumeroInput === 1) {
    return "In Elaborazione"
  }
  else if (NumeroInput === 2) {
    return "Spedito"
  }
  else if (NumeroInput === 3) {
    return "Consegnato"
  }
  else {
    return "Stato Sconosciuto"
  }
}

console.log(TrovaStatoSpedizione(1))
console.log(TrovaStatoSpedizione(2))
console.log(TrovaStatoSpedizione(3))
console.log(TrovaStatoSpedizione(6))