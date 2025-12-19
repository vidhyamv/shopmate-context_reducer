import { Banner, Card } from "../../components"
import useTitle from '../../hooks/useTitle';
import Products from './../../data/products.json'
import './ProductList.css'

function ProductList({title}) {

  useTitle(title);

  return (
    <>
      <main>
        {/* <Banner /> */}
        <section className='container'>
          <div className='products'>
          { Products.map((product) =>
            <Card key={product.id} product={product} />
          )}
          </div>
        </section>
      </main>
    </>
  )
}

export default ProductList
