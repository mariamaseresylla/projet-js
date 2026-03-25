import Mobile from "./mobile";
import eggImage from "src/scripts/assets/images/blue-egg.png";
import eggImage2 from "src/scripts/assets/images/green-egg.png"
import eggImage3 from "src/scripts/assets/images/yellow-egg.png"
export default class Egg extends Mobile{
    constructor(x,y, deltaX=0,deltaY=4){
        super(x,y, deltaX,deltaY=4); 
        this.image=this.alea() ;
    }


    draw(context) {
    context.drawImage(this.image,this.x,this.y)
  }
     alea(){
        const img1=this.createImage(eggImage);
        const img2=this.createImage(eggImage2)
        const img3= this.createImage(eggImage3)
        const listImage=[img1,img2,img3]
        const n= Math.floor( Math.random()*3);
        return listImage[n];
    }
    
       
    
  }
