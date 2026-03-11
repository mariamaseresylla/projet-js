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
    this.ball= new Ball(50,50);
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
    this.ball.move(this.canvas);
    this.ball.draw(this.context);
    this.animationRequest =window.requestAnimationFrame(()=>this.animate());

    
  }
}
