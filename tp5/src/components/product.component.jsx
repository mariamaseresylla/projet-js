import "../assets/style/product.css"

const Product=(props)=>{
    return(
         <div className="info">
            <div className="name">{props.name}</div>
            <div className="description">{props.description}</div>
            <div className="weight">{props.weight}</div>
        </div>
    )

}
export default Product