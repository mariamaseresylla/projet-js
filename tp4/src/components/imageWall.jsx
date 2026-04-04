import '../assets/style/murImages.css';

import dataImages from "../data/dataImages.js"

const ImageWall=({images})=>{
    const  imgs = images.map(img=> <img
                                        src={img.image}
                                        alt={img.texte}
                                        title={img.texte}
                                        key={img.image}


        />);
  return (
  <div id="mur">
      {imgs}
    </div>
  );
} 
export default ImageWall;