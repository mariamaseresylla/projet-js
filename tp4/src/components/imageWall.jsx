import '../assets/style/murImages.css';

import dataImages from "../data/dataImages.js"

const ImageWall=(images)=>{
    const  imgs = images.map(img=> <img
                                        {...src}
                                        {...title}
                                        {... key}

        />)
  return (
    <div id= "mur"  >imgs </div>
  );
}
export default ImageWall;