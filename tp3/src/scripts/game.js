import Mobile from "./mobile";
import Basket from "./basket" 
import KeyManager from './keyManager';
import Egg from "./egg";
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
      this.time= setInterval(()=> this.addEgg(),1000);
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
         this.animate()
    }
  }

   animate(){
      this.context.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
      this.basket.handleMoveKeys(this.keyManager)
      this.basket.move(this.#canvas); 
      this.basket.draw(this.context);
      this.basket.handleMoveKeys(this.keyManager);
      this.eggList= this.eggList.filter(elem=> ! elem.collisionWith(this.basket));
      this.eggList.forEach(elt => {elt.move(this.#canvas);elt.draw(this.context)});
      this.animationRequest =window.requestAnimationFrame(()=>this.animate());
      this.removeEggs();
    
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
         this.eggList.filter(egg=>egg.y<this.#canvas.height)
      }
      }
   // à compléter




