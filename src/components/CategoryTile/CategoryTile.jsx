import "./CategoryTile.css";
import { Link } from "react-router-dom";
export default function CategoryTile({ category }) {
  return (
    <Link className="category-tile" to={`/products?category=${encodeURIComponent(category.slug || category.id)}`}>
      {category.image ? <img src={category.image} alt={category.name} loading="lazy" /> : <div className="category-placeholder">FN</div>}
      <span>{category.name}</span>
    </Link>
  );
}
import React from "react";
