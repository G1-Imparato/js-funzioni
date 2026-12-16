// Traccia 05 · La fascia d'età
// La consegna è nel README, alla voce "05 · La fascia d'età".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                                      "trovaFasciaEta"
  Di quali dati ha bisogno?                            "Ha bisogno del dato Numero in entrata"
  Deve restituire qualcosa?                            "Deve restituire una stringa es: 
                                                         Minorenne sotto i 18 anni;"
  Di che tipo?                                         "Stringa"

  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"



function trovaFasciaEta(Eta) {
  if (Eta < 0 || isNaN(Eta)) {
    return "Eta non valida"
  }
  else {
    if (Eta < 18) {                    //0-17
      return "Minorenne"
    }
    else if (Eta < 36) {            //18-35
      return "Giovane Adulto"
    }
    else if (Eta <= 60) {        //36-60
      return "Adulto"
    }
    else {
      return "Senior"           //60+
    }
  }
}

console.log(trovaFasciaEta(4))
console.log(trovaFasciaEta(-3))
console.log(trovaFasciaEta(16))
console.log(trovaFasciaEta(60))
console.log(trovaFasciaEta(34))
console.log(trovaFasciaEta("diciotto"))
