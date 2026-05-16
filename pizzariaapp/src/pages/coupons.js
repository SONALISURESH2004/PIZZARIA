import React, { useState, useEffect } from "react";

const offers = [
  {
    title: "Family Feast",
    coupon: "FAMILY25",
    discount: 25,
    image: "👨‍👩‍👧",
    description: "25% off for family orders.",
  },
  {
    title: "Couple Special",
    coupon: "LOVE20",
    discount: 20,
    image: "💑",
    description: "20% off for couples.",
  },
  {
    title: "Friends Combo",
    coupon: "FRIENDS15",
    discount: 15,image: "🎉",
    description: "15% off for friends.",
  },
  {
    title: "Student Saver",
    coupon: "STUDENT10",
    discount: 10,
    image: "🎓",
    description: "10% off for students.",
  },
];

const banners = [
  "❤️ Celebrate Love with Special Offers",
  "👨‍👩‍👧 Family Time, Family Savings",
  "🎉 Friends Together, Better Deals",
  "🎓 Student Discounts Available",
];

function Offers({ setAppliedCoupon }) {
  const [bannerIndex, setBannerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const applyOffer = (offer) => {
    setAppliedCoupon({
      code: offer.coupon,
      discount: offer.discount,
    });

    alert(`${offer.coupon} applied successfully!`);
  };

  return (
    <div className="container mt-4">
      <div className="bg-warning text-dark text-center p-4 rounded shadow mb-4">
        <h2>{banners[bannerIndex]}</h2>
      </div>

      <div className="row">
        {offers.map((offer, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card shadow h-100 text-center">
              <div className="card-body">
                <h1>{offer.image}</h1> <h5>{offer.title}</h5>
                <p>{offer.description}</p>
                <h6>{offer.coupon}</h6>
                <button
                  className="btn btn-dark"
                  onClick={() => applyOffer(offer)}
                >
                  Apply Offer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;