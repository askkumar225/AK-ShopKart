// import "./Footer.css";

// export const Footer = () => {
//   return (
//     <footer className="footer text-white">
//       <div className="container py-5">
//         <div className="row">

//           {/* Brand */}
//           <div className="col-md-4 mb-4">
//             <h2 className="text-warning fw-bold">
//               AK-ShopKart
//             </h2>
//             <p>
//               Your one-stop destination for Electronics,
//               Fashion, Groceries, Beauty Products,
//               Accessories, and much more.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div className="col-md-4 mb-4">
//             <h4 className="text-warning">
//               Quick Links
//             </h4>

//             <ul className="list-unstyled">
//               <li><a href="#home">Home</a></li>
//               <li><a href="#about">About</a></li>
//               <li><a href="#products">Products</a></li>
//               <li><a href="#contact">Contact</a></li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div className="col-md-4 mb-4">
//             <h4 className="text-warning">
//               Contact Us
//             </h4>

//             <p>
//               <i className="bi bi-geo-alt-fill"></i>
//               {" "}India
//             </p>

//             <p>
//               <i className="bi bi-envelope-fill"></i>
//               {" "}support@akshopkart.com
//             </p>

//             <p>
//               <i className="bi bi-telephone-fill"></i>
//               {" "}+91 7671920689
//             </p>

//             {/* Social Icons */}
//             <div className="social-icons ">
//               <a href="#">
//                 <i className="bi bi-facebook"></i>
//               </a>

//               <a href="#">
//                 <i className="bi bi-instagram"></i>
//               </a>

//               <a href="#">
//                 <i className="bi bi-twitter-x"></i>
//               </a>

//               <a href="https://www.linkedin.com/in/r-ashok-ask/">
//                 <i className="bi bi-linkedin"></i>
//               </a>

//               <a href="#">
//                 <i className="bi bi-youtube"></i>
//               </a>
//             </div>
//           </div>

//         </div>
//         <hr />
//         <div className="text-center">
//           <p className="mb-0">
//             © 2026 AK-ShopKart | All Rights Reserved
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer bg-dark text-white mt-5">

      <div className="container py-5">

        <div className="row">

          {/* Brand */}

          <div className="col-lg-4 col-md-6 mb-4">

            <h2 className="text-warning fw-bold mb-3">
              <i className="bi bi-shop me-2"></i>
              AK-ShopKart
            </h2>

            <p className="text-light">
              Your one-stop destination for Electronics,
              Fashion, Beauty, Groceries, Mobile Phones,
              Laptops, Accessories and much more.
            </p>

          </div>

          {/* Quick Links */}

          <div className="col-lg-4 col-md-6 mb-4">

            <h4 className="text-warning mb-4">
              Quick Links
            </h4>

            <ul className="list-unstyled">

              <li className="mb-3">
                <a href="/" className="footer-link">
                  Home
                </a>
              </li>

              <li className="mb-3">
                <a href="/about" className="footer-link">
                  About
                </a>
              </li>

              <li className="mb-3">
                <a href="/products" className="footer-link">
                  Products
                </a>
              </li>

              <li className="mb-3">
                <a href="/contact" className="footer-link">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-lg-4 col-md-12">

            <h4 className="text-warning mb-4">
              Contact Us
            </h4>

            <p>
              <i className="bi bi-geo-alt-fill text-warning me-2"></i>
              Hyderabad, India
            </p>

            <p>
              <i className="bi bi-envelope-fill text-warning me-2"></i>
              support@akshopkart.com
            </p>

            <p>
              <i className="bi bi-telephone-fill text-warning me-2"></i>
              +91 7671920689
            </p>

            {/* Social Icons */}

            <div className="d-flex align-items-center justify-content-center">

              <a href="#" className="social-icon me-3">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#" className="social-icon me-3">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#" className="social-icon me-3">
                <i className="bi bi-twitter-x"></i>
              </a>

              <a
                href="https://www.linkedin.com/in/r-ashok-ask/"
                target="_blank"
                rel="noreferrer"
                className="social-icon me-3"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a href="#" className="social-icon me-3">
                <i className="bi bi-youtube"></i>
              </a>

            </div>

          </div>

        </div>

        <hr className="border-secondary mt-4" />

        <div className="text-center">

          <p className="mb-0">
            © 2026 AK-ShopKart | All Rights Reserved
          </p>

        </div>

      </div>

    </footer>
  );
};