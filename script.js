function verif(){
    nomp=document.getElementById("np").value
    texa=document.getElementById("tex").value
    num=document.getElementById("num").value
    ema=document.getElementById("ema").value
    if(!(nomp!="" && lettre(nomp))){
        alert("Vérifier Votre Nom Et Prénom")
        return false
    }
    if(texa==""){
        alert("Poser Votre Sujet")
        return false
    }
    if(!(num!="" && chiffre(num))){
        alert("Votre Numéro s'il vous plait")
        return false
    }
}
function lettre(ch) {
  for (let i = 0; i < ch.length; i++) {
    let c = ch[i].toUpperCase();
    if (!((c >= "A" && c <= "Z") || c == " ")) {
      return false;
    }
  }
  return true;
}
function chiffre(ch) {
  for (let i = 0; i < ch.length; i++) {
    let c = ch[i].toUpperCase();
    if (!((c >= "0" && c <= "9") || c == " ")) {
      return false;
    }
  }
  return true;
}

prtot = 0;
function ajout(prix) {
  prtot = prtot + parseInt(prix);
   document.getElementById("res").innerHTML = "La somme des produits est = " + prtot +"DT";
}
