import '../assets/style/murImages.css';


const ImageWall=({images, imageChange})=>{
  
    const  imgs = images.map(img=> <img
                                        src={img.image}
                                        alt={img.texte}
                                        title={img.texte}
                                        key={img.image}
                                        onMouseOver={() => imageChange(img.image, img.texte)}

        />);
  return (
  <div id="mur">
      {imgs}
    </div>
  );
} 
export default ImageWall;