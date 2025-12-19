import { Route, Routes } from 'react-router-dom'
import { ProductList, CartList, ProductDetail, PageNotFound } from './../pages'

function AllRoutes() {

  return (
    <Routes>
        <Route path="" element={<ProductList title="Shopmate" />} />
        <Route path="cart" element={<CartList title="Carts / Shopmate" />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="*" element={<PageNotFound title="Page Not Found / Shopmate" />} />
    </Routes>
  )
}

export default AllRoutes
