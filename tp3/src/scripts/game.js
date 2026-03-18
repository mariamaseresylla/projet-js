import Mobile from "./mobile";
import Basket from "./basket" 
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
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.basket.draw(this.context);
      this.animationRequest =window.requestAnimationFrame(()=>this.animate());

    
  }
   }
   // à compléter




