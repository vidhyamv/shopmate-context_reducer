import React from 'react'
import { useParams } from 'react-router-dom';
import Products from './../../data/products.json'
import './ProductDetail.css'

function ProductDetail() {
  const {id} = useParams();

  const item = Products?.find((item => item.id == id));
  if (!item) {
    return <div>Loading product...</div>
  }

  const { name, price , image } = item

  return (
     <main>
      <section className='container'>
        <div className='p-wrapper'>
          <div className='p-image'>
            <img className="p-img" src={image} alt="" />
          </div>
          <div className="details">
            <div className='p-title'>{name}</div>
            <div className='p-price'>$ {price}</div>
          </div>
        </div>  
      </section>
    </main>
  )
}

export default ProductDetail
