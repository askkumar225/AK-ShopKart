// import hero1 from "../assets/hero1.png";



// export const About = () => {
//   return (
//     <>
//       {/* Hero Section */}
//       <div
//         className="container-fluid"
//         style={{
//           backgroundColor: "#ffffff",
//           padding: "60px 30px",
//         }}
//       >
//         <div className="row align-items-center">

//           <div className="col-md-6">
//             <h5
//               style={{
//                 color: "#ffb703",
//                 fontWeight: "bold",
//               }}
//             >
//               ABOUT AK-SHOPKART
//             </h5>

//             <h1
//               style={{
//                 color: "#212529",
//                 fontSize: "60px",
//                 fontWeight: "700",
//               }}
//             >
//               Shop Smart,
//               <br />
//               Live Better
//             </h1>

//             <p
//               style={{
//                 color: "#555",
//                 fontSize: "20px",
//                 lineHeight: "1.8",
//               }}
//             >
//               AK-ShopKart is your trusted online shopping destination offering quality products a affordable prices. We bring thousands of
//               products across multiple categories to your fingertips.
//             </p>

//             <button
//               className="btn text-white mt-3"
//               style={{
//                 backgroundColor: "#ffb703",
//                 border: "none",
//                 padding: "12px 30px",
//                 borderRadius: "10px",
//               }}
//             >
//               Shop Now
//             </button>
//           </div>

//           <div className="col-md-6 text-center">
//             <img
//               // src="https://img.freepik.com/free-vector/online-shopping-concept-illustration_114360-1084.jpg"
//               src={hero1}
//               alt="Shopping"
//               className="img-fluid"
//               style={{
//                 maxHeight: "400px" , borderRadius:"30px" , boxShadow: "0 10px 25px rgba(159, 156, 136, 0.2)", marginTop:"20px"
//               }}
//             />
//           </div>

//         </div>
//       </div>

//       {/* About Details */}
//       <div
//         className="container-fluid"
//         style={{
//           backgroundColor: "#f4ecec",
//           padding: "80px 50px",
//         }}
//       >
//         <div className="row align-items-center">

//           <div className="col-md-6">
//             <div className="row g-4">

//               <div className="col-6">
//                 <img
//                   src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
//                   alt="Electronics"
//                   className="img-fluid rounded-4 shadow-lg"
//                 />
//               </div>

//               <div className="col-6">
//                 <img
//                   src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
//                   alt="Fashion"
//                   className="img-fluid rounded-4 shadow-lg"
//                 />
//               </div>

//             </div>
//           </div>

//           <div className="col-md-6">
//             <h5 className="text-warning fw-bold">
//               WHY CHOOSE US
//             </h5>

//             <h2
//               className="fw-bold mb-4"
//               style={{
//                 color: "#212529",
//               }}
//             >
//               Best Shopping Experience
//             </h2>

//             <p
//               style={{
//                 color: "#555",
//                 lineHeight: "1.8",
//               }}
//             >
//               AK-ShopKart offers Electronics, Fashion, Mobile Phones, Laptops, Beauty Products,
//               Home Appliances, Groceries, Sports Items, Accessories and much more.
//             </p>

//             <p
//               style={{
//                 color: "#555",
//                 lineHeight: "1.8",
//               }}
//             >
//               We focus on quality products, secure
//               payments, fast delivery, easy returns,and excellent customer support.
//             </p>

//             <p
//               style={{
//                 color: "#555",
//                 lineHeight: "1.8",
//               }}
//             >
//               Our mission is to make online shopping simple, affordable, and enjoyable for
//               everyone.
//             </p>

//             <button
//               className="btn text-white"
//               style={{
//                 backgroundColor: "#ffb703",
//                 border: "none",
//                 padding: "12px 30px",
//                 borderRadius: "10px",
//               }}
//             >
//               Explore More
//             </button>
//           </div>

//         </div>
//       </div>
//     </>
//   );
// };


// import hero1 from "../assets/hero1.png";

export const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="container py-5 mt-5">
        <div className="row align-items-center">

          <div className="col-lg-6">

            <h6 className="text-warning fw-bold text-uppercase">
              About AK-ShopKart
            </h6>

            <h1 className="display-4 fw-bold my-3">
              Shop Smart,
              <br />
              Live Better
            </h1>

            <p
              className="text-secondary"
              style={{
                fontSize: "20px",
                lineHeight: "36px"
              }}
            >
              AK-ShopKart is your trusted online shopping destination.
              We offer premium products across multiple categories
              including Electronics, Fashion, Beauty, Groceries,
              Home Essentials and much more.
            </p>

            <button className="btn btn-warning btn-lg px-4 mt-3">
              Shop Now
            </button>

          </div>

          <div className="col-lg-6 text-center mt-4 mt-lg-0">

            <img
              src="https://images.unsplash.com/photo-1557821552-17105176677c"
              alt="AK-ShopKart"
              className="img-fluid rounded-4 shadow"
              style={{
                maxHeight: "500px"
              }}
            />

          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="py-5"
        style={{
          background: "#f8f9fa"
        }}
      >
        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"
                alt="Shopping"
                className="img-fluid rounded-4 shadow"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h6 className="text-warning fw-bold">
                WHY CHOOSE US
              </h6>

              <h2 className="fw-bold mb-4">
                Best Online Shopping Experience
              </h2>

              <p className="text-secondary fs-5">
                We believe shopping should be simple, secure and
                affordable. Our platform offers high-quality products
                with fast delivery and trusted customer service.
              </p>

              <div className="row mt-4">

                <div className="col-md-6 mb-3">

                  <div className="card border-0 shadow-sm h-100">

                    <div className="card-body">

                      <h5>🚚 Fast Delivery</h5>

                      <p className="text-secondary mb-0">
                        Quick shipping across India.
                      </p>

                    </div>

                  </div>

                </div>

                <div className="col-md-6 mb-3">

                  <div className="card border-0 shadow-sm h-100">

                    <div className="card-body">

                      <h5>🔒 Secure Payment</h5>

                      <p className="text-secondary mb-0">
                        100% safe online transactions.
                      </p>

                    </div>

                  </div>

                </div>

                <div className="col-md-6 mb-3">

                  <div className="card border-0 shadow-sm h-100">

                    <div className="card-body">

                      <h5>⭐ Premium Quality</h5>

                      <p className="text-secondary mb-0">
                        Genuine products from trusted brands.
                      </p>

                    </div>

                  </div>

                </div>

                <div className="col-md-6 mb-3">

                  <div className="card border-0 shadow-sm h-100">

                    <div className="card-body">

                      <h5>💬 24/7 Support</h5>

                      <p className="text-secondary mb-0">
                        Dedicated customer assistance anytime.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Statistics */}
      <section className="py-5">

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3 mb-4">

              <h1 className="text-warning fw-bold">
                200+
              </h1>

              <h5>Products</h5>

            </div>

            <div className="col-md-3 mb-4">

              <h1 className="text-warning fw-bold">
                20+
              </h1>

              <h5>Categories</h5>

            </div>

            <div className="col-md-3 mb-4">

              <h1 className="text-warning fw-bold">
                5K+
              </h1>

              <h5>Happy Customers</h5>

            </div>

            <div className="col-md-3 mb-4">

              <h1 className="text-warning fw-bold">
                99%
              </h1>

              <h5>Customer Satisfaction</h5>

            </div>

          </div>

        </div>

      </section>

      {/* Mission */}
      <section
        className="py-5"
        style={{
          background: "#081229",
          color: "white"
        }}
      >

        <div className="container text-center">

          <h2 className="fw-bold">
            Our Mission
          </h2>

          <p
            className="mt-4 mx-auto"
            style={{
              maxWidth: "800px",
              lineHeight: "34px",
              fontSize: "18px"
            }}
          >
            Our mission is to make online shopping easy,
            affordable and enjoyable for everyone by providing
            quality products, secure payment methods,
            fast delivery and excellent customer support.
          </p>

          <button className="btn btn-warning btn-lg mt-3">
            Explore Products
          </button>

        </div>

      </section>
    </>
  );
};