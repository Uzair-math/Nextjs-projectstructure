"use client";

import { useProducts } from "../../hooks/useProducts";

export default function DataPage() {
  const { products, loading, error } = useProducts();

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (error) return <p className="text-center mt-5 text-danger">{error}</p>;

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4" style={{ fontSize: "32px", fontWeight: "bold" }}>
        Products from API
      </h1>

      <div className="row g-4">
        {products.map((product) => (
          <div key={product.id} className="col-md-4 col-lg-3">
            <div className="card h-100">
              <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text text-muted" style={{ fontSize: "14px" }}>
                  {product.description.slice(0, 80)}...
                </p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-primary">${product.price}</span>
                  <span className="badge bg-success">{product.category}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
