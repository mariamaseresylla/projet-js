import Mobile from "./mobile";
import basketImage from './assets/images/basket.png';

export default class Basket extends Mobile{
    constructor(x,y, deltaX=0,deltaY=0){
        super(x,y, deltaX,deltaY);
        this.image=this.createImage(basketImage)
         this.moving=null;
    }

    moveLeft() {              
        this.deltaX =  - 10; }
    moveRight() {
        this.deltaX =  + 10; 
    }  
    moveUp() {
         this.deltaY = -10; }
    moveDown() {
         this.deltaY = +10; }

    move(box){
        this.x = Math.max(0, Math.min(box.width - this.width, this.x + this.deltaX));
        this.y = Math.max(0, Math.min(box.height - this.height, this.y + this.deltaY));
    }
    stopMoving() {
        this.deltaX = 0;
        this.deltaY = 0; 
    }
    handleMoveKeys(keyManager) {
        this.stopMoving();    
        if (keyManager.left)  
            this.moveLeft();
        if (keyManager.right) 
            this.moveRight();
        if (keyManager.up){
            this.moveUp();
        } 
        if (keyManager.down){
            this.moveDown();
        } 
    }
}