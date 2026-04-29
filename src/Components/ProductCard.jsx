import React from 'react'
import { Link } from 'react-router'

function ProductCard({ image, name, category, price }) {
  return (
    <div className="product-card">
      {/* product photo*/}
      <div className="card-image">
        <img src={image} alt={name} />
      </div>
      {/*text info below the image*/}
      <div className="card-body">
        <span className="card-category">{category}</span>
        <h3 className="card-name">{name}</h3>
        <p className="card-price">${price}</p>
        {/*Links to the product details page*/}
        <Link to="/product-details/1" className="btn btn-primary">
          View Details
        </Link>
      </div>
    </div>
  )
}

export default ProductCard
