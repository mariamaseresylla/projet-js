import '../assets/style/murImages.css';
import { useState } from 'react';
import dataImages from "../data/dataImages.js"
import ImageDetails from "../components/imageDetails.jsx";
import ImageWall from "../components/imageWall.jsx";
const ImageApp = () => {
  const [image, setImage] = useState(imageNew);
  const [texte , setText]= useState(texteNew)
  ;
  return (
    <div> <ImageWall 
            images = {dataImages} 
            onImageChange={imageChanged}
           ></ImageWall>
          <ImageDetails  >
           image={image}
           texte={texte}
          </ImageDetails>
      </div>
  );
}
export default ImageApp;
 const imageChanged=({newImage, newText})=>{
  setImage(newImage)
  setText(newText)
        
}

 