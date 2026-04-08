import '../assets/style/murImages.css';
import dataImages from "../data/dataImages.js"
const ImageDetails = ({ image, texte, filterText, setFilterText }) => {
  return (
    <div id="details">

      <input
        id="filtre"
        type="text"
        placeholder="filtre image..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
      />

      <img src={image} alt={texte} />

      <div className="legende">
        {texte}
      </div>

    </div>
  );
};

export default ImageDetails;