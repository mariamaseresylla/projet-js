import Mobile from "./mobile";
import rocketImage from "./assets/images/rocket.png";
export default class Rocket extends Mobile{
    constructor(x,y, deltaX=6,deltaY=0){
        super(x,y, deltaX,deltaY); 
        this.image=this.createImage(rocketImage)
    }
     move(canvas){
        this.x+= this.deltaX;
    
  }
}