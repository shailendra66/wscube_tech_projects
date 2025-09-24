import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
// import { createBrowserRouter } from "react-router";
// import { RouterProvider } from "react-router/dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './assets/css/style.css'
import HomeOld from './Components/HomeOld'
import Product from './Components/Product';
import Home from './Components/Home';
import ContactUs from './Components/ContactUs';
import Faq from './Components/Faq';
import RootLayout from './Components/RootLayout';
import ProductDetails from './Components/ProductDetails';
import Context from './ContextAPI/Context';
import ViewCart from './Components/ViewCart';
import LoginRegister from './Components/LoginRegister';

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Home/>,
//   },
//   {

//     path: "/contact-us",
//     element: <ContactUs/>,
//   },
//   {
//     path: "/faq",
//     element: <Faq />,
//   },
//   {
//     path: "/products",
//     element: <Product />,
//   },
// ]);

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <RouterProvider router={router} />
//   </StrictMode>,
// )

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Context>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/products" element={<Product />} />
          <Route path="/contact-us" element={<ContactUs />} />
          {/* <Route path="product/product-details/:id/:slug?" element={<ProductDetails />} /> */}
          <Route path="product/product-details/:id" element={<ProductDetails />} />
          <Route path="/view-carts" element={<ViewCart />} />
          <Route path="/login-register" element={<LoginRegister />} />
        </Route>
      </Routes>
    </Context>
  </BrowserRouter>,
)
