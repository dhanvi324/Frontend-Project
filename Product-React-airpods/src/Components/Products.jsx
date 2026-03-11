import Product from "./Product"

function Products({ products }) {
  return (
    <div className="bg-amber-800 p-6">
      <h1 className="text-white text-2xl mb-4">Products</h1>
      <div className="grid grid-cols-2 gap-6">
      {
        products.map((obj) => (
          <Product key={obj.productId} product={obj} />
        ))
      }
</div>
    </div>
  )
}
export default Products