
// la source de l'image à utiliser pour la balle
import ballImgSrc from './assets/images/ball.png';

/* TYPE Ball */
export default class Ball {

	static BALL_WIDTH = 48;
  image
  constructor(x,y,deltaX=3,deltaY=-2) {
    // A COMPLETER...
    this.image = this.#createImage(ballImgSrc);
    this.x=x;
    this.y=y;
    this.deltaX=deltaX
    this.deltaY=deltaY
    this.image.height=Ball.BALL_WIDTH;
    this.image.width= Ball.BALL_WIDTH;
  }

  /* draw this ball, using the given drawing 2d context */
  draw(context) {
    context.drawImage(this.image,this.x,this.y)
  }


  /* crée l'objet Image à utiliser pour dessiner cette balle */
  #createImage(imageSource) {
	  const newImg = new Image();
  	newImg.src = imageSource;
  	return newImg;
  }
  get width() {
    return this.image.width;
  }
  get height() {
    return this.image.height;
  }


  move(canvas){
    if (this.x+ this.deltaX+Ball.BALL_WIDTH> canvas.width|| this.x +this.deltaX<0){
        this.deltaX= -this.deltaX;
    }
    if(this.y+this.deltaY+Ball.BALL_WIDTH>canvas.height || this.y+this.deltaY<0){
        this.deltaY= -this.deltaY;
    }
    this.x+= this.deltaX;
    this.y+= this.deltaY;
    
  }

}
