//1
// String = 'Ciao' , Number = 10 , 5... , Boolean (True/False) , Undefinded , Null(Valore Nullo) 

//2
let nome: string = 'Daniele'
let eta: number = 20
let stoStudiandoTS: boolean = true

//3
const greet = function  (name: string){
  return "Ciao " + name
}

//4
const sum = function (a: number, b: number) {
  return a + b
}
// ritorna un NUMBER 

//5
const PrezzoIVA = (prezzo: number): number => {
return prezzo * 1.22
}

//6
const concatenaStringhe = function(nome1: string, cognome: string) {
const concatena = nome1 + " " + cognome
return concatena.length
}

console.log(concatenaStringhe('Daniele', 'Bulgaru'))

//7
// La Type Union é un unione di piu tipo di variabili e si scrive in questo modo 
let mixed: number | string
mixed = 50
mixed = 'Ciao!!'

//8
let nullUndefinded: null | undefined
nullUndefinded = null
nullUndefinded = undefined

//9
type Months =
  | "Gennaio"
  | "Febbario"
  | "Marzo"
  | "Aprile"
  | "Maggio"
  | "Giugno"
  | "Luglio"
  | "Agosto"
  | "Settembre"
  | "Ottobre"
  | "Novembre"
  | "Dicembre"

  //10
  const numbers: number[] = [1 , 2 , 3]
  const numbers2: Array<number> = [1 , 2 , 3]

  //11
  const tupla: readonly[string, string, string, number , number] = ['Divano', 'Letto' , 'Comodino', 10 , 15]

  //12
  // le interface possono essere “estese” e unite automaticamente tra loro;
  // type invece sono più adatti per creare combinazioni di tipi, come:“string oppure number” , tuple ,  tipi personalizzati più complessi.

  //13
  interface persona {
    firstname: string
    lastname: string
    age: number
  }

  //14
  interface utente{
    nome: string
    cognome: string
    eta: number
    email: string
    telefono? : string
  }

  //15
  type Studente = {
  nome: string
  voto: number
  }

const studenti: Studente[] = [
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
  ]

  //16
  interface Veicolo{
    marca: string
    modello: string
    trazione: string
  }

  interface Veicolo2 extends Veicolo{
    colore: string
  }
  