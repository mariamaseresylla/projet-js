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
    // à définir
  }

  animate(){
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ball.move();
    this.ball.draw(this.context);
    this.requete_anim =window.requestAnimationFrame(animateBall);

    
  }
}
