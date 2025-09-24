import React, { useEffect } from 'react';
import '../assets/css/product.css';
import DiscoverProduct from './DiscoverProduct';
import ProductListing from './ProductListing';

export default function Product() {
  return (
    <>
      <DiscoverProduct/>
      <ProductListing/>
    </>
  )
}
