import React from 'react'
import { Link } from 'react-router'

function CategoryCard({ icon, name, count }) {
  return (
    <Link to="/products" className="category-card">
      <span className="cat-icon">{icon}</span>
      <h3 className="cat-name">{name}</h3>
      <p className="cat-count">{count} items</p>
    </Link>
  )
}

export default CategoryCard
