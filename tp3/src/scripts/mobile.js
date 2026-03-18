//import ballImgSrc from './assets/images/ball.png';

export default class Mobile{
    static MOBILE_WIDTH = 48;
    imgSrc;
    constructor(x,y, deltaX=0,deltaY=0){
        this.x=x;
        this.y=y;
        this.deltaX= deltaX;
        this.deltaY= deltaY;
        this.image=this.createImage(this.imgSrc)
        this.moving=false;
    }
     /* draw , using the given drawing 2d context */
    draw(context){
         context.drawImage(this.image,this.x,this.y)

    }

    move(canvas){
        if (this.x+ this.deltaX+Mobile.MOBILE_WIDTH>= canvas.width|| this.x +this.deltaX<0){
            this.deltaX= -this.deltaX;
        }
        if(this.y+this.deltaY+Mobile.MOBILE_WIDTH>=canvas.height || this.y+this.deltaY<0){
            this.deltaY= -this.deltaY;
        }
        this.x+= this.deltaX;
        this.y+= this.deltaY;
    }

     /* crée l'objet Image à utiliser  */
    createImage(imageSource) {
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

}

