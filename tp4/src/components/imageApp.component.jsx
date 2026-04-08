import '../assets/style/murImages.css';
import { useState } from 'react';
import dataImages from "../data/dataImages.js"
import ImageDetails from "../components/imageDetails.jsx";
import ImageWall from "../components/imageWall.jsx";
const ImageApp = () => {
  const [image, setImage] = useState(dataImages[3].image);
  const [texte , setText]= useState(dataImages[3].texte);
  const imageChanged=(newImage, newText)=>{
    setImage(newImage)
    setText(newText)
  }
  const [filterText, setFilterText]= useState('');
  return (
    <div> <ImageWall 
            images = {dataImages} 
            imageChange={imageChanged}
            filterText={filterText}
           ></ImageWall>
          <ImageDetails 
          image={image}
          texte={texte} 
          filterText={filterText}
          setFilterText={setFilterText}>
          
          </ImageDetails>
      </div>
  );
}
export default ImageApp;
 

 