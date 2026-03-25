
// importation de la classe Game.js
import Game from './game.js';


// mise en place de l'action des clics sur les boutons + les gestionnaires du clavier pour contrôler Greedy
const init = () => {
   const canvas = document.getElementById("playfield");
   const game = new Game(canvas);
   document.getElementById("stopAndStartGame").addEventListener("click", () => game.startAndStop()  );
   window.addEventListener('keydown',(e) =>  game.keyDownActionHandler(e));
   window.addEventListener('keyup',(e) =>  game.keyUpActionHandler(e))
}
window.addEventListener("DOMContentLoaded",init);
//init();

//
console.log('le bundle a été généré');
