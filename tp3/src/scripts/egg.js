import Mobile from "./mobile";
import eggImage from "src/scripts/assets/images/blue-egg.png";
import eggImage2 from "src/scripts/assets/images/green-egg.png"
import eggImage3 from "src/scripts/assets/images/yellow-egg.png"
export default class Egg extends Mobile{
    constructor(x,y, deltaX=0,deltaY=0){
        super(x,y, deltaX,deltaY); 
        this.image=this.createImage(eggImage)  
    }

}