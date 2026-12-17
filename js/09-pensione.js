// Traccia 09 · Quanto manca alla pensione
// La consegna è nel README, alla voce "09 · Quanto manca alla pensione".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?                                           "TrovaEtaPensione" 
  Di quali dati ha bisogno?                                 "di una stringa" con il tipo di lavoro, es: "postino",
  Deve restituire qualcosa?                                 restituisce la relativa eta per andare in pensione, "62" o "67"
  Di che tipo?                                              stringa

 Come si chiama?                                           "calcolaAnniAllaPensione"
  Di quali dati ha bisogno?                                 anno di nascita, anno corrente e tipo di lavoro
  Deve restituire qualcosa?                                 restituisce la relativa eta per andare in pensione, "62" o "67"
  Di che tipo?                                              stringa


  STEPS
  1 -  dichiaro la funzione trovaetaoensione, che riceve il tipo di lavoro "usurante" o "ordinario"
  2 - if "usurante" return 62, else if "ordinario" 67
  3 -dichiaro la funzione calcolaanniallapensione, che riceve anno di nascita, anno corrente e tipo di lavoro
  4- dentro questa funzione, richiamo la prima funzione, e mi faccio dire l'eta per la pensione es (67), poi faccio  anno corrrente meno anno attuale e ricavo l'eta, e poi sottraggo 67 all'eta, e trovo 36, che sono gli anni mancanti
  5-
*/

// # Le funzioni


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

function TrovaEtaPensione(Tipo) {
  if (Tipo === "Usurante" || Tipo === "usurante") {
    return 62
  }
  if (Tipo === "Ordinario" || Tipo === "ordinario") {
    return 67
  }
}

function calcolaAnniAllaPensione(AnnoDiNascita, AnnoCorrente, Tipo) {
  const AnnoPensione = TrovaEtaPensione(Tipo)
  const Eta = AnnoCorrente - AnnoDiNascita
  let AnniAllaPensione = AnnoPensione - Eta

  if (AnniAllaPensione < 0) {
    return 0
  }
  return `Per raggiungere la pensione ci vorranno ancora: ${AnniAllaPensione} anni`
}




console.log(calcolaAnniAllaPensione(2000, 2026, "ordinario"))