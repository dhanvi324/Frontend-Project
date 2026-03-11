function Product(props){
    let {productId,name,price,brand,description,image}=props.product

    return(
        <div className="w-2xs p-3  bg-amber-50 text-center">
        <h1>{name}</h1>
        <p>{price}</p>
        <p>{brand}</p>
        <p>{description}</p>
        <img src={image} />
        </div>
    )
}
export default Product