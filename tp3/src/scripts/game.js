import Mobile from "./mobile";
import Basket from "./basket" 
import KeyManager from './keyManager';
import Egg from "./egg";
import Rocket from  './rocket';
export default class Game {

   #canvas;
   // à compléter

   constructor(canvas) {
      this.#canvas = canvas;
      this.basket= new Basket((this.#canvas.width /2),(this.#canvas.height)/2);
      this.eggList=[];
      this.rocketList=[];
      this.score=0;
      this.animationRequest=null;
      this.context= canvas.getContext("2d")
      this.keyManager = new KeyManager();
      this.life=3;
      // à compléter
   }

   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }

  
   startAndStop() {
      if (this.animationRequest){
         window.cancelAnimationFrame(this.animationRequest);
         this.animationRequest=null;
    }
      else{
         this.time = setInterval(() => this.addEgg(), 1000);
         this.time2 = setInterval(() => this.addRocket(), 1000);
         this.animate()
    }
  }

   animate(){
      this.context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
      //Basket
      this.basket.handleMoveKeys(this.keyManager)
      this.basket.move(this.#canvas); 
      this.basket.draw(this.context);
      //eggs
      this.eggList.forEach(egg => {egg.move(this.#canvas);egg.draw(this.context)});
      this.updateScore();
      this.removeEggs();
      this.eggList= this.eggList.filter(elem=> ! elem.collisionWith(this.basket));
      //this.eggList= this.eggList.filter(egg=> ! this.rocketList.some(rocket=>rocket.collisionWith(egg)));
     
     //Rocket
      this.rocketList.forEach(elt => {elt.move(this.#canvas);elt.draw(this.context)});
      this.removeScore();
      this.removeRocket();
      this.rocketList= this.rocketList.filter(elem=> ! elem.collisionWith(this.basket));
      this.animationRequest =window.requestAnimationFrame(()=>this.animate());
     
  
  }
     
    keyDownActionHandler(event) {
     switch (event.key) {
         case "ArrowLeft":
         case "Left":
             this.keyManager.leftPressed();
             break;
         case "ArrowRight":
         case "Right":
             this.keyManager.rightPressed();
             break;
        case "ArrowUp": 
        case "Up":
             this.keyManager.upPressed(); 
             break;
        case "ArrowDown": 
        case "Down":
            this.keyManager.downPressed();
             break;
         default: return;
     }
     event.preventDefault();
  }
   keyUpActionHandler(event) {
         switch (event.key) {
               case "ArrowLeft":
               case "Left":
                  this.keyManager.leftReleased();
                  break;
               case "ArrowRight":
               case "Right":
                  this.keyManager.rightReleased();
                  break;
               case "ArrowUp":
               case "Up":
                  this.keyManager.upReleased();
                     break;
               case "ArrowDown":
               case "Down":
                  this.keyManager.downReleased()
                  ; break;
               default: return;
         }
         event.preventDefault();
      }
       alea(n){
       return Math.floor( Math.random()*n);
      }
      addEgg(){
       const egg= new Egg(0,0);
          const newX= this.alea(this.#canvas.width - egg.width);
          this.eggList.push(new Egg(newX,0));  
      
        }
      removeEggs(){
           this.eggList =this.eggList.filter(egg=>egg.y<this.#canvas.height)
      }

       addRocket(){
       const rocket= new Rocket(0,0);
          const newY= this.alea(this.#canvas.height - rocket.height);
          this.rocketList.push(new Rocket(0,newY));  
      
        }
      removeRocket(){
         this.rocketList= this.rocketList.filter(rocket=>rocket.x<this.#canvas.width)
      }
      updateScore(){
       const  scoreElem=document.getElementById("score");
   
         this.eggList.forEach(egg=>{
            if (egg.collisionWith(this.basket)){

               this.score+=100;
               scoreElem.textContent= this.score;
            }
         })

            
      }
      removeScore(){
         const  scoreElem=document.getElementById("score");
         const lifes= document.getElementById("life")
         this.rocketList.forEach(rocket=>{
            if ( rocket.collisionWith(this.basket)){
                  this.score-=500;
                  scoreElem.textContent= this.score;
                  this.life--;
                  lifes.textContent=this.life;
                  if (this.life <= 0) {
                  this.startAndStop(); 
                  alert("Game Over !"); 
         }
            }});
      }

      }


   // à compléter




