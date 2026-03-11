import Ball from './ball';

/* TYPE Animation */
export default class Animation {

  canvas
  ball
  context
  requete_anim
  constructor(canvas,ball){
    this.context= canvas.getContext("2d")
    this.canvas= canvas;
    this.ball=ball;
    this.requete_anim= null

  }

  /* start the animation or stop it if previously running */
  startAndStop() {
    if (this.requete_anim){
      window.cancelAnimationFrame(this.requete_anim);
    }
    this.animate()
  }

  animate(){
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ball.move();
    this.ball.draw(this.context);
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.requete_anim =window.requestAnimationFrame(()=>animate);

    
  }
}
