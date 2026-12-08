import "./NotFound.css";
import { Link } from "react-router-dom";
export default function NotFound() {
  return <main className="not-found"><p className="eyebrow dark">404 · PAGE NOT FOUND</p><h1>Looks like this space is empty.</h1><p>The page you're looking for may have moved.</p><Link to="/" className="btn-primary-custom">Return home</Link></main>;
}
import React from "react";
