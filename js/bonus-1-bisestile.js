// Bonus 1 · Febbraio bisestile
// La consegna è nel README, alla voce "Bonus 1 · Febbraio bisestile".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                                         "VerificaAnnoBisestile"  2026 %===4 = 0
  Di quali dati ha bisogno?                               riceve un anno, es 2026
  Deve restituire qualcosa?                               se l'anno è bisestile, restituisce true, senno restituisce false
  Di che tipo?                                            booleano


  Come si chiama?                                         "ContaGiorniDelMese"
  Di quali dati ha bisogno?                               riceve un mese, es gennaio ecc
  Deve restituire qualcosa?                               restitusice quanti giorni ha quel mese, 30,31 ecc 
  Di che tipo?                                            Numerico




  STEPS
  1 - dichiaro la funzione VVerificaAnnoBisestile(anno), inserendo la condizione, if (anno% 4 === 0)
       {return true} else {return false};)
  2 - dichiaro la funzione ContaGiornidelmese(Mese, anno), deve prima capire se l'annno è bisestile e lo fa usando la prima funzione,
      dopo averlo capito, entra nella condizione ("febbraio" === 29) senno (febbraio === 28)
  3 -
*/

// # Le funzioni


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

function VerificaAnnoBisestile(Anno) {

  if (Anno % 4 === 0 && Anno % 100 !== 0 || Anno % 400 === 0) {                            ///2024 = 0 = Bisestile/true
    return true
  }
  else {
    return false
  }
}



const GiornoDelMese = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


function ContaGiorniDelMese(Anno, Mese) {
  if (Mese < 1 || Mese > GiornoDelMese.length) {
    return 0
  }
  const Bisestilita = VerificaAnnoBisestile(Anno)
  if (Bisestilita && Mese === 2) {
    return 29
  }
  return GiornoDelMese[Mese - 1]
}



console.log(ContaGiorniDelMese(2028, 2))
console.log(ContaGiorniDelMese(2028, 6))
console.log(ContaGiorniDelMese(2026, 2))
console.log(ContaGiorniDelMese(2026, 6))
