// Bonus 2 · Il programma del taxi
// La consegna è nel README, alla voce "Bonus 2 · Il programma del taxi".


/*
  STEPS
  1 - Dichiaro la funzione VerificaOraNotturna, 
  che mi restituisce se l orario inserito è notturno o no (mezzanotte/5) quindi (0/5)
  2 - Dichiaro la seconda funzione "CalcolaTotaleCorsa" che pptima 
  guarda se le ore inserite tramite prompt sono notturne o no, se sono anche solo una
  delle due, LA TARIFFA è +5
  3- dichiaro le due tre costanti prompt, 1= CostoBase, 2= OraDiPartenza 3=OraDiArrivo

*/


// # Fase di output

function VerificaOraNotturna(Ora) {
  if (Ora >= 0 && Ora <= 5) {
    return true
  }
  return false
}



function VerificaOraValida(Ora) {
  if (Ora > 23 || Ora < 0 || isNaN(Ora)) {
    return false
  }
  return true
}





const PrezzoBase = parseInt(prompt(`Prezzo Base :`))
const OraDiPartenza = parseInt(prompt(`Ora di partenza :`))
const OraDiArrivo = parseInt(prompt(`Ora di arrivo :`))


function CalcolaTotaleCorsa(PrezzoBase, OraPartenza, OraArrivo) {
  const OraDiPartenza = VerificaOraNotturna(OraPartenza)    //Booleano
  const OraDiArrivo = VerificaOraNotturna(OraArrivo)        //Booleano

  if (PrezzoBase === 0 || isNaN(PrezzoBase)) {
    return `Prezzo non valido`
  }

  else {
    const OraValidaArrivo = VerificaOraValida(OraArrivo)
    const OraValidaPartenza = VerificaOraValida(OraPartenza)

    if (OraValidaArrivo === false || OraValidaPartenza === false) {
      return `Orario non valido`
    }
    else {
      if (OraDiPartenza === true || OraDiArrivo === true) {
        return `Il totale della corsa è di : ${PrezzoBase + 5} €`
      }
      else {
        return `Il totale della corsa è di : ${PrezzoBase} €`
      }
    }
  }
}
alert(CalcolaTotaleCorsa(PrezzoBase, OraDiPartenza, OraDiArrivo))