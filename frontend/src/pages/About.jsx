import React from 'react';
import './About.css';  // We'll add some custom styles here

export default function About() {
  return (
    <div className="about-page-wrapper py-5" style={{ marginTop: '5.5rem' }}>
      <div className="container bg-white p-5 rounded shadow-sm">
        <h2 className="text-primary mb-4 fw-bold border-start border-4 border-primary ps-3">
          About Nalai Hardware suppliers
        </h2>
        
        <p className="lead text-secondary mb-4">
          NALAI HARDWARE SUPPLIERS is a trusted provider of quality products, committed to delivering exceptional value
          and customer satisfaction since 2020. Our mission is to bring affordable, reliable, and diverse
          goods to our community with integrity and care.
        </p>

        <p className="mb-4 text-muted fs-5">
          We prioritize sustainable sourcing and excellent service to build lasting relationships with
          our customers. Whether you're shopping for daily essentials or specialty items, Simba Limited
          aims to meet your needs with professionalism and passion.
        </p>

        <h4 className="mt-5 mb-3 text-primary fw-semibold">Our Values</h4>

        <ul className="list-group list-group-flush fs-5">
          <li className="list-group-item ps-0 border-0">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            Customer-centric service
          </li>
          <li className="list-group-item ps-0 border-0">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            Quality and affordability
          </li>
          <li className="list-group-item ps-0 border-0">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            Integrity and transparency
          </li>
          <li className="list-group-item ps-0 border-0">
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            Innovation and growth
          </li>
        </ul>
      </div>
    </div>
  );
}
