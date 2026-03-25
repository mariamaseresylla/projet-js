import Mobile from "./mobile";
import rocketImage from "src/scripts/assets/images/rocket.png";
export default class Rocket extends Mobile{
    constructor(x,y, deltaX=0,deltaY=0){
        super(x,y, deltaX,deltaY); 
        this.image=this.createImage(rocketImage)
    }

}