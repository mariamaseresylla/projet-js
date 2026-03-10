'use strict';

// des listes pour des tests
const numbers = [2, 3, 5, 4, 10, 6];
const persons = [ {name : 'timoleon', age : 12 }, {name : 'bilbo', age : 111 }, {name : 'frodo', age : 33 }, {name : 'sam', age : 26 }];

/********** EXERCICE 1 ***********************/
console.log(` *** EXERCICE 1 *** `);

// exemple de manière de répondre aux questions d'un exercice

// Q1
/* computes the double of its parameter
 * @param x (number) a number
 * @return (number) the double of *x*
*/
const example = x => x * 2;

//Q2
// tests d'exécution de la fonction example
console.log(`Q2 - example(10) : ${example(10)}`);
console.log(`Q2 - example(21) : ${example(21)}`);

// Q3
/* filter and keep the elements of *list* smaller than *max*
 * @param list (Array) list of elements
 * @param max (Any) upper bound filter value
 * @return (Array) list of elements of *list* smaller than *max*
*/
const example2 = (list, max) => list.filter( elt => elt < max );

// Q4
// tests d'exécution de la fonction example2
console.log(`Q4 - example2(numbers, 5) : ${example2(numbers, 5)}`);

/*********************************************/


/********** EXERCICE 2 ***********************/
console.log(` *** EXERCICE 2 *** `);

// Q1
/**
 * return the list of name
 */
console.log(persons.map( elt =>elt.name));


//Q2
//print the first letter of the name on the person
console.log(persons.map( elt =>elt.name[0].toUpperCase()));

//Q3
console.log(persons.map(( elt,i,array) => elt.name[i]));


//Q4.1
/**
 * the string equivalent to that passed
 *  as a parameter but whose first character is in uppercase 
 *@param x(sring)
 *@return (string) the string equivalent to that passed as a parameter but whose first character is in uppercase.
 */
const capitalize=  x => x[0].toUpperCase()+ x.substring(1)

console.log(`Q4.1 - capitalize(mariama) : ${capitalize("mariama")}`)


//Q4.2

console.log(persons.map( elt =>elt.name[0].toUpperCase()+ elt.name.substring(1)));

//Q5.1
/**
 * 
 * @param liste(array) 
 * @param func(function)
 */
const myMap=(liste,func) =>{
    let res=[];
    for (let elt of liste)
        res.push( func(elt) )
    return res ;}

//5.2
console.log(myMap(persons, elt => capitalize(elt.name)));



/*********************************************/


/********** EXERCICE 3 ***********************/
console.log(` *** EXERCICE 3 *** `);

console.log(` Q1`)

const ages = persons.map( person => person.age );
console.log(ages);
const maxAge = Math.max(...ages);
console.log(maxAge);
const timoStr = 'timoleon';
const timoArray = [...timoStr];  
console.log(timoArray);                       
const newTimoStr = timoArray.join('-');
console.log(newTimoStr);

 //Q2
 /**
  * @param s(sting)
  */
 const shiftCodePoint=n =>{
   const c = n.codePointAt(0);
    
    return c+9301
 }

 console.log(`Q2 -  shiftCodePoint(m) : ${ shiftCodePoint("m")}`)

//Q3
/**
 * 
 * @param  (x)
 * @returns 
 */
const shiftCodePointList=x => {
    const tab= [...x];
    const b=tab.map(elt=> shiftCodePoint(elt));
    return b;
}
   
console.log(`Q3`)
console.log( shiftCodePointList("timoleon"))


// Q4

const noms= persons.map(elt =>{
   const code= [...elt.name].map(elm=>shiftCodePoint(elm))
 return   String.fromCodePoint( ...code);
});
console.log(noms);
/*********************************************/


/********** EXERCICE 4 ***********************/
console.log(` *** EXERCICE 4 *** `);

//Q1
console.log(`Q1`)
console.log(numbers.map(elt=> elt*10));

//Q2
console.log(`Q2`)
/**
 * 
 * @param {*} n 
 * @param {*} l 
 * @returns 
 */
 const multiples=(n ,l)=> l.map(elt=> elt*n);

 
console.log(multiples(10,[2, 3, 5, 4, 10, 6]))
/*********************************************/

/********** EXERCICE 5 ***********************/
console.log(` *** EXERCICE 5 *** `);
console.log(`Q1`);
//Q1
 numbers.forEach(elt=>console.log(elt));

 console.log(`Q2`);

 persons.forEach(elt=>console.log(` ${elt.name} a ${elt.age} ans `))

 //Q3
 const myForEach=(liste,fonc)=>{
    const c=[];
    for (let i in liste){
        const elem= liste[i]
        fonc(elem)}
 }


/*********************************************/

/********** EXERCICE 6 ***********************/

console.log(` *** EXERCICE 6 *** `);

console.log(`Q1`);
console.log(numbers.filter(elt=>(elt<5)));

const createAcronym= phrase =>{
    const phraseSplit= phrase.split(' ');
    const filterPhrase= phraseSplit.filter(elt=>elt.length>3)
    const res= filterPhrase.map(elt=> elt[0].toUpperCase())
    return res.join('');
}


console.log(`Q3 createAcronym(phrase):${createAcronym('formations en informatique de lille')}`)
/*********************************************/


/********** EXERCICE 7 ***********************/
console.log(` *** EXERCICE 7 *** `);
//Q1
/**
 * 
 * @param {*} phrase 
 * @returns 
 */
const nbLetter=phrase=> phrase.split(' ').reduce((previous, elem)=> previous+elem.length,0);
console.log(`Q1 nbLetter(phrase):${nbLetter('formations en informatique de lille')}`)
//Q2
/**
 * 
 * @param {*} a 
 * @param {*} b 
 * @returns 
 */
const max=(a,b)=> a > b ? a : b;
console.log(`Q2  max=(10,15): ${max(10,15)}`);
/**
 * Results in the largest number of a list of numbers.
 * @param {*} numbers 
 * @returns 
 */
const maxNumber=numbers=> numbers.reduce((prev,elem)=>max(prev,elem));
console.log(`Q2  maxNumber([1,9,214,200]): ${maxNumber([1,9,214,200])}`);


//Q3
/**
 * Results in the largest number of a list of numbers. but with math.max
 * @param {*} numbers2 
 * @returns 
 */
const maxNumber2= numbers2=>Math.max(...numbers2);
console.log(`Q3  maxNumber2([1,9,214,200]): ${maxNumber2([1,9,214,200])}`);


//Q4
/**
 * 
 * @param  {...any} nombre 
 * @returns 
 */
const sum= (...nombre)=>nombre.reduce((previous,elem)=> previous+ elem,0);

console.log(`Q4  sum(): ${sum()}`);
console.log(`Q4  sum(1,2): ${sum(1,2)}`);
console.log(`Q4  sum(1,2,3,4,5): ${sum(1,2,3,4,5)}`);





/*********************************************/


/********** EXERCICE 8 ***********************/
console.log(` *** EXERCICE 8 *** `);

const lesInvites = ['Tim Oleon', 'Timo Leon', 'Bilbo', 'Frodo', 'Sam', 'Merry', 'Pippin']
const lesReponses = [
                  {nom : 'Sam', present : 'oui'},
                  {nom : 'Tim Oleon', present : 'non'},
                  {nom : 'Bilbo', present : 'oui'},
                  {nom : 'Frodo', present : 'oui'},
                  {nom : 'Timo Leon', present : 'non'},
                 ];
const participants=(lesInvites,reponses)=>{
    const nonParticipants = reponses
        .filter(rep => rep.present === 'non')
        .map(rep => rep.nom);

    return lesInvites.filter(nom => !nonParticipants.includes(nom));
}
console.log(participants(lesInvites, lesReponses));
/*********************************************/

/********** EXERCICE 9 ***********************/
console.log(` *** EXERCICE 9 *** `);



/*********************************************/

/********** EXERCICE 10 ***********************/
console.log(` *** EXERCICE 10 *** `);



/*********************************************/
