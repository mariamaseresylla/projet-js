import '../assets/style/murImages.css';

import dataImages from "../data/dataImages.js"
import ImageDetails from "../components/imageDetails.jsx";
import ImageWall from "../components/imageWall.jsx";
const ImageApp = () => {

  return (
    <div> <ImageWall image = {dataImages}>img </ImageWall>
          <ImageDetails> Image details</ImageDetails>
      </div>
  );
}
export default ImageApp;
