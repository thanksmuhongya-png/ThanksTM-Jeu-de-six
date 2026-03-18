const joueur = document.querySelector('.joueur');
const genial = document.querySelector('.genial');
const reponse = document.getElementById('reponse');
const recommencer = document.getElementById('recommencer');

const p1 = document.getElementById('p1');
const p2 = document.getElementById('p2');

const nbrJeu1 = document.getElementById('nbrJeu1');
const nbrJeu2 = document.getElementById('nbrJeu2');
const nbrJeu3 = document.getElementById('nbrJeu3');
const nbrJeu4 = document.getElementById('nbrJeu4');

const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');

var nbrAlea1 = Math.random()*5;
var alea1 = Math.round(nbrAlea1);
nbrJeu1.innerHTML = alea1 + 1;

var nbrAlea2 = Math.random()*5;
var alea2 = Math.round(nbrAlea2);
nbrJeu2.innerHTML = alea2 + 1;

var nbrAlea3 = Math.random()*5;
var alea3 = Math.round(nbrAlea3);
nbrJeu3.innerHTML = alea3 + 1;

var nbrAlea4 = Math.random()*5;
var alea4 = Math.round(nbrAlea4);
nbrJeu4.innerHTML = alea4 + 1;

let compteur1 = 0;
let compteur2 = 0;

btn1.addEventListener('click', () => {
    btn1.disabled = true;
    btn2.disabled = false;

    var nbrAlea1 = Math.random()*5;
    var alea1 = Math.round(nbrAlea1);
    nbrJeu1.innerHTML = alea1 + 1;

    var nbrAlea2 = Math.random()*5;
    var alea2 = Math.round(nbrAlea2);
    nbrJeu2.innerHTML = alea2 + 1;

    if(alea1 == alea2){
        compteur1 = compteur1 + alea1 + 1;
        p1.innerHTML = compteur1 + ' Points';
        btn1.disabled = false;
        btn2.disabled = true;
        if(compteur1 >= 30){
            joueur.style.scale='0.0';
            genial.style.scale='1.0';
            reponse.innerHTML = 'Joueur1 a gagné avec ' + compteur1 + ' POINTS';
            reponse.style.textShadow='1px 1px 2px #0f0';
        }else{}
    }
});
btn2.addEventListener('click', () => {
    btn1.disabled = false;
    btn2.disabled = true;

    var nbrAlea3 = Math.random()*5;
    var alea3 = Math.round(nbrAlea3);
    nbrJeu3.innerHTML = alea3 + 1;

    var nbrAlea4 = Math.random()*5;
    var alea4 = Math.round(nbrAlea4);
    nbrJeu4.innerHTML = alea4 + 1;

    if(alea3 == alea4){
        compteur2 = compteur2 + alea3 + 1;
        p2.innerHTML = compteur2 + ' Points';
        btn1.disabled = true;
        btn2.disabled = false;
        if(compteur2 >= 30){
            joueur.style.scale='0.0';
            genial.style.scale='1.0';
            reponse.innerHTML = 'Joueur2 a gagné avec ' + compteur2 + ' POINTS';
            reponse.style.textShadow='1px 1px 2px #f00';
        }else{}
    }
});
recommencer.addEventListener('click', () => {
    location.reload();
})
