import { Route, Routes } from "react-router-dom";
import Navsec from "./src/components/Navsec";

import About from "./src/pages/About";
import Wishlist from "./src/pages/Wishlist";
import Cart from "./src/pages/Cart";
import Mainlayout from "./src/components/Mainlayout";
import Details from "./src/pages/Details";

function Ecommerce() {
  return (
    <Routes>
      <Route path="/" element={<Navsec />}>
        <Route path="home" element={<Mainlayout />} />
        <Route path="detail" element={<Details/>}/>
        <Route path="about" element={<About />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="cart" element={<Cart />} />
      </Route>
    </Routes>
  );
}

export default Ecommerce;
