import '../assets/style/murImages.css';

import dataImages from "../data/dataImages.js"

const ImageWall=({images})=>{
    const  imgs = images.map(img=> <img
                                        src={img.src}
                                        title={img.title}
                                        key={img.images}

        />);
  return (
   {imgs}
  );
} 
export default ImageWall;