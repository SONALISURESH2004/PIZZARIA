import React from "react";

import storyImage from "../assets/abt us.jpg";
import chefsImage from "../assets/chef.jpg";
import deliveryImage from "../assets/45min del.jpg";

function Home() {
  const testimonials = [
    {
      name: "Sonu",
      review: "The Paneer Tikka Pizza was absolutely delicious!",
      rating: 5,
    },
    {
      name: "Arun",
      review: "Loved the custom pizza builder and fast delivery.",
      rating: 5,
    },
    {
      name: "Aswi",
      review: "Amazing offers and great taste.",
      rating: 5,
    },
  ];

  return (
    <div className="container mt-5">
      {/* Hero Section */}
      <h1 className="text-center display-4 fw-bold mb-4">
        🍕 Welcome to Pizzaria
      </h1>

      {/* Our Story */}
      <section className="text-center mb-5">
        <h2 className="fw-bold mb-3">Our Story</h2>

        <p className="lead mx-auto" style={{ maxWidth: "900px" }}>
          Pizzaria was founded with a passion for bringing authentic Italian
          flavors to pizza lovers. We combine traditional recipes, premium
          ingredients, and expert craftsmanship to create delicious pizzas that
          are fresh, flavorful, and unforgettable.
        </p>
      </section>

      {/* Fresh Ingredients */}
      <section className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src={storyImage}
            alt="Fresh Ingredients"
            className="img-fluid rounded shadow"
            style={{ maxWidth: "400px", maxHeight: "350px" }}
          />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold">Fresh Ingredients</h2>
          <p className="lead">
            We use handpicked vegetables, premium cheese, aromatic herbs, and
            high-quality toppings to ensure every pizza is bursting with fresh
            flavor and rich taste.
          </p>
        </div>
      </section>

      {/* Expert Chefs */}
      <section className="row align-items-center mb-5">
        <div className="col-md-6 order-md-2">
          <img
            src={chefsImage}
            alt="Expert Chefs"
            className="img-fluid rounded shadow"
            style={{ maxWidth: "400px", maxHeight: "350px" }}
          />
        </div>
        <div className="col-md-6 order-md-1">
          <h2 className="fw-bold">Expert Chefs</h2>
          <p className="lead">
            Our skilled chefs prepare every pizza with precision and creativity,
            blending traditional techniques with innovative flavors to deliver
            a memorable dining experience.
          </p>
        </div>
      </section>

      {/* Quick Delivery */}
      <section className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src={deliveryImage}
            alt="Quick Delivery"
            className="img-fluid rounded shadow"
            style={{ maxWidth: "400px", maxHeight: "350px" }}
          />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold">Quick Delivery</h2>
          <p className="lead">
            We ensure your pizzas are delivered hot and fresh to your doorstep
            with our fast and reliable delivery service.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-5 mb-5">
        <h2 className="text-center fw-bold mb-4">
          What Our Customers Say
        </h2>

        <div className="row">
          {testimonials.map((item, index) => (
            <div className="col-md-4 mb-3" key={index}>
              <div className="card shadow h-100 border-0">
                <div className="card-body text-center">
                  <h5 className="fw-bold">{item.name}</h5>
                  <p className="fs-5">{Array(item.rating).fill("⭐").join("")}</p>
                  <p className="text-muted fst-italic">
                    "{item.review}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;