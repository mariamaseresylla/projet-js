import Animation from "./animation.js";

export default class AnimationWithObstacle extends Animation { 
   constructor(canvas,collision){
    super(canvas);
    this.collision= collision;
   }
   

   animate(){
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.balls.forEach(elem => elem.move(this.canvas));
    this.balls= this.balls.filter(elem=> ! elem.collisionWith(this.collision));
    this.balls.forEach(elem=> elem.draw(this.context));
    this.animationRequest =window.requestAnimationFrame(()=>this.animate());

    };
    
}