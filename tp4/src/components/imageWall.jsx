import '../assets/style/murImages.css';


const ImageWall=({images, imageChange,filterText})=>{
  const filteredImages = images.filter(img =>
    img.texte.toLowerCase().includes(filterText.toLowerCase())
  );
    const imgs =filteredImages.map((img, index) => (
    <img
      key={index}
      src={img.image}
      alt={img.texte}
      title={img.texte}
      onMouseOver={() => imageChange(img.image, img.texte)}
    />
  ));

  return (
  <div id="mur">
      {imgs}
    </div>
  );
} 
export default ImageWall;