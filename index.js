"use strict";
//1
// String = 'Ciao' , Number = 10 , 5... , Boolean (True/False) , Undefinded , Null(Valore Nullo) 
//2
let nome = 'Daniele';
let eta = 20;
let stoStudiandoTS = true;
//3
const greet = function (name) {
    return "Ciao " + name;
};
//4
const sum = function (a, b) {
    return a + b;
};
// ritorna un NUMBER 
//5
const PrezzoIVA = (prezzo) => {
    return prezzo * 1.22;
};
//6
const concatenaStringhe = function (nome1, cognome) {
    const concatena = nome1 + " " + cognome;
    return concatena.length;
};
console.log(concatenaStringhe('Daniele', 'Bulgaru'));
//7
// La Type Union é un unione di piu tipo di variabili e si scrive in questo modo 
let mixed;
mixed = 50;
mixed = 'Ciao!!';
//8
let nullUndefinded;
nullUndefinded = null;
nullUndefinded = undefined;
//10
const numbers = [1, 2, 3];
const numbers2 = [1, 2, 3];
//11
const tupla = ['Divano', 'Letto', 'Comodino', 10, 15];
const studenti = [
    {
        nome: "Daniele",
        voto: 28
    },
    {
        nome: "Marco",
        voto: 30
    },
    {
        nome: "Luca",
        voto: 25
    }
];
