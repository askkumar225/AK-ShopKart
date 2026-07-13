
import all from "../assets/all.png";

export const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div
        className="container-fluid"
        style={{
          background: "linear-gradient(135deg, #dff5ff, #f5f5dc)",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <div className="row align-items-center">

            {/* Left Content */}
            <div className="col-lg-6 mb-5 mb-lg-0">

              <span
                className="badge bg-warning text-dark px-3 py-2 mb-3"
                style={{ fontSize: "16px" }}>
                Welcome to AK-ShopKart
              </span>

              <h1 className="fw-bold"
                style={{
                  fontSize: "60px",
                  lineHeight: "70px",
                  color: "#081229",
                }}
              >
                Shop Everything<br /> You Need
              </h1>
              <p className="mt-4"
                style={{
                  fontSize: "20px",
                  color: "#555",
                  lineHeight: "34px",
                }}
              >
                Discover Electronics, Fashion, Groceries, Beauty Products,
                Furniture, Home Appliances, Shoes, Watches and much more at the
                best prices.
              </p>

              <div className="mt-4">
                <button className="btn btn-warning btn-lg text-white rounded-pill px-4 me-3">
                  Shop Now
                </button>

                <button className="btn btn-outline-dark btn-lg rounded-pill px-4">
                  Learn More
                </button>
              </div>

            </div>

            {/* Right Image */}
            <div className="col-lg-6 text-center mt-4">
              <img
                src={all}
                alt="Shopping"
                className="img-fluid"
                style={{ maxHeight: "500px" ,borderRadius:"20px",}}
              />
            </div>

          </div>
        </div>
      </div>

      {/* Categories */} 
      

      <div className="container py-5">

       <h2 className="fw-bold text-center mb-5">
                  Shop Our Top Categories
         </h2>

        <div className="row g-4">

          {/* Mobiles */}

          <div className="col-lg-2 col-md-4 col-6">
            <div className="card border-0 shadow text-center p-4 h-100">
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200"
                alt="Mobiles"
                className="img-fluid mx-auto"
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "contain",
                }}
              />
              <h5 className="mt-3">Mobiles</h5>
            </div>
          </div>

          {/* Electronics */}

          <div className="col-lg-2 col-md-4 col-6">
            <div className="card border-0 shadow text-center p-4 h-100">
              <img
                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200"
                alt="Electronics"
                className="img-fluid mx-auto"
                style={{ width: "80px", height: "80px", objectFit: "contain",
                }}
              />
              <h5 className="mt-3">Electronics</h5>
            </div>
          </div>

          {/* Fashion */}

          <div className="col-lg-2 col-md-4 col-6">
            <div className="card border-0 shadow text-center p-4 h-100">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200"
                alt="Fashion"
                className="img-fluid mx-auto"
                style={{ width: "80px", height: "80px", objectFit: "contain",
                }}
              />
              <h5 className="mt-3">Fashion</h5>
            </div>
          </div>

          {/* Furniture */}

          <div className="col-lg-2 col-md-4 col-6">
            <div className="card border-0 shadow text-center p-4 h-100">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=200"
                alt="Furniture"
                className="img-fluid mx-auto"
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "contain",
                }}
              />
              <h5 className="mt-3">Furniture</h5>
            </div>
          </div>

          {/* Groceries */}

          <div className="col-lg-2 col-md-4 col-6">
            <div className="card border-0 shadow text-center p-4 h-100">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=200"
                alt="Groceries"
                className="img-fluid mx-auto"
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "contain",
                }}
              />
              <h5 className="mt-3">Groceries</h5>
            </div>
          </div>

          {/* Accessories */}

          <div className="col-lg-2 col-md-4 col-6">
            <div className="card border-0 shadow text-center p-4 h-100">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200"
                alt="Accessories"
                className="img-fluid mx-auto"
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "contain",
                }}
              />
              <h5 className="mt-3">Accessories</h5>
            </div>
          </div>

        </div>

      </div>

       
    </>
  );
}; 






// import mai from "../assets/mai.png";

// export const Home = () => {
//   return (
//     <>
//       {/* Hero Section */}

//       <section className="hero-section">

//         <div className="container">

//           <div className="row align-items-center">

//             {/* Left */}

//             <div className="col-lg-6">

//               <span className="badge bg-warning text-dark hero-badge">
//                 ⭐ Welcome to AK-ShopKart
//               </span>

//               <h1 className="hero-title">
//                 Everything You Need,
//                 <br />
//                 All in One Place
//               </h1>

//               <p className="hero-text">

//                 Explore Electronics, Fashion, Furniture,
//                 Groceries, Beauty Products, Mobile Phones,
//                 Watches, Accessories and much more at the
//                 best prices.

//               </p>

//               <div className="mt-4">

//                 <button className="btn btn-warning btn-lg rounded-pill px-4 me-3">

//                   Explore Products

//                 </button>

//                 <button className="btn btn-outline-dark btn-lg rounded-pill px-4">

//                   Learn More

//                 </button>

//               </div>

//             </div>

//             {/* Right */}

//             <div className="col-lg-6 text-center">

//               <img
//                 src={mai}
//                 alt="Shopping"
//                 className="img-fluid hero-image"
//               />

//             </div>

//           </div>

//         </div>

//       </section>

//      

//       {/* Features */}

//       <section className="container py-5">

//         <h2 className="text-center fw-bold mb-5">

//           Why Shop With Us?

//         </h2>

//         <div className="row g-4">

//           <div className="col-md-4">

//             <div className="card border-0 shadow h-100 text-center p-4">

//               <i className="bi bi-truck feature-icon"></i>

//               <h4 className="mt-3">

//                 Free Delivery

//               </h4>

//               <p>

//                 Fast delivery across India with
//                 secure packaging.

//               </p>

//             </div>

//           </div>

//           <div className="col-md-4">

//             <div className="card border-0 shadow h-100 text-center p-4">

//               <i className="bi bi-credit-card feature-icon"></i>

//               <h4 className="mt-3">

//                 Secure Payments

//               </h4>

//               <p>

//                 Safe online transactions with
//                 multiple payment options.

//               </p>

//             </div>

//           </div>

//           <div className="col-md-4">

//             <div className="card border-0 shadow h-100 text-center p-4">

//               <i className="bi bi-arrow-repeat feature-icon"></i>

//               <h4 className="mt-3">

//                 Easy Returns

//               </h4>

//               <p>

//                 Hassle-free return policy with
//                 dedicated customer support.

//               </p>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* Statistics */}

//       <section className="stats-section">

//         <div className="container">

//           <div className="row text-center">

//             <div className="col-md-3">

//               <h2>10K+</h2>

//               <p>Happy Customers</p>

//             </div>

//             <div className="col-md-3">

//               <h2>200+</h2>

//               <p>Products</p>

//             </div>

//             <div className="col-md-3">

//               <h2>50+</h2>

//               <p>Brands</p>

//             </div>

//             <div className="col-md-3">

//               <h2>24/7</h2>

//               <p>Customer Support</p>

//             </div>

//           </div>

//         </div>

//       </section>

//     </>
//   );
// };

