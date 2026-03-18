import Ball from './ball';

/* TYPE Animation */
export default class Animation {

  canvas
  ball
  context
  animationRequest
  constructor(canvas){
    this.context= canvas.getContext("2d")
    this.canvas= canvas;
    this.balls= new Array();
    this.animationRequest= null

  }

  /* start the animation or stop it if previously running */
  startAndStop() {
    if (this.animationRequest){
      window.cancelAnimationFrame(this.animationRequest);
      this.animationRequest=null
    }
    else{
      this.animate()
    }
  }

  animate(){
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.balls.forEach(elt => {elt.move(this.canvas);elt.draw(this.context)});
    this.animationRequest =window.requestAnimationFrame(()=>this.animate());

    
  }
/**choose   */
  alea(n){
    return Math.floor( Math.random()*n);
  }
  inRange(min,max){
   let val = Math.floor(Math.random() * (max - min)) + min;
    if (val >= 0) val += 1;
    return val;
  }

  addBall(){
    const newX= this.alea(this.canvas.width-Ball.BALL_WIDTH);
    const newY=this.alea(this.canvas.height-Ball.BALL_WIDTH);
    const newDeltaX=this.alea(5)
    const newDeltaY= this.alea(-5)

    this.balls.push(new Ball(newX,newY,))

  }
}
