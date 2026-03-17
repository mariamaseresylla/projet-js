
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
  collisionWith(collision){
    const x1=this.x
    const  y1 =this.y
    const  x2=this.x+ Ball.BALL_WIDTH
    const  y2= this.y+Ball.BALL_WIDTH 
    const  obsX1 =collision.x 
    const  obsY1=collision.y
    const  obsX2=collision.x+collision.width
    const  obsY2=collision.y+collision.height
    let p1={x:Math.max(x1,obsX1),y:Math.max(y1,obsY1)}
    let p2={x:Math.min(x2,obsX2),y:Math.min(y2,obsY2)}
    return p1.x< p2.x  && p1.y < p2.y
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
    if (this.x+ this.deltaX+Ball.BALL_WIDTH>= canvas.width|| this.x +this.deltaX<0){
        this.deltaX= -this.deltaX;
    }
    if(this.y+this.deltaY+Ball.BALL_WIDTH>=canvas.height || this.y+this.deltaY<0){
        this.deltaY= -this.deltaY;
    }
    this.x+= this.deltaX;
    this.y+= this.deltaY;
    
  }

  
}
