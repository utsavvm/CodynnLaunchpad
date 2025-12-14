import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Socials from "../pages/Socials";

function Navsec() {
  const links = [
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
  ];

  
  

  const navigate = useNavigate();
  const [activeLink, setActiveLink] = useState();
  const location = useLocation();
  useEffect(() => {
   const currentLink = links.find((link) => link.path === location.pathname);
   if (currentLink){
    setActiveLink(currentLink.name);
   }
    else{
      setActiveLink("null");
    }
   
  }, [location]);


  return (
    <>
      <div className="flex justify-between items-center gap-6 pr-18 p-6 bg-white text-black text-lg">
        
      
       <div className="ml-28 w-45 h-10 flex items-center">
  <img 
    src="/Assets/NavSec.png" 
    alt="Logo" 
    className="absolute w-10 h-8 object-contain"
  />
  <span className="relative ml-3.5 text-[14px] font-kaisei text-[#FF6B00]">ECOMMERCE WEBSITE</span>
</div>

       
        <div className="mr-20 gap-8 flex text-[14px] text-black font-inter font-normal">
          {links.map((link) => (
            <span
            
              onClick={() => {
                setActiveLink(link.name);
                navigate(link.path);
              }}
              className={`cursor-pointer ${activeLink === link.name ? 'text-gray-500' : 'text-black'} hover:text-gray-500`}
            >
              {link.name}
            </span>
          ))}
        </div>

       
       <div className="flex gap-4 items-center">
          {/* Search Bar */}
           <div
           
            className="group relative w-[30px] h-[30px] p-1.5 flex rounded-full border hover:bg-black cursor-pointer"
          >
            <img
              src="/Assets/search-icon-black.png"
              alt="Fav"
              className="w-full h-full object-contain group-hover:opacity-0"
            />
            <img
              src="/Assets/search-icon-white.png"
              alt="Fav"
              className="w-full h-full object-contain p-1.5 absolute top-0 left-0 opacity-0 group-hover:opacity-100"
            />
          </div>

          {/* Favourite Icon */}
 {/* Favourite Icon */}
<div
  onClick={() => navigate("/wishlist")} // Add leading slash
  className={`
    group relative w-[30px] h-[30px] p-1.5 border flex rounded-full cursor-pointer
    ${location.pathname === "/wishlist" ? "bg-black" : "bg-white hover:bg-black"}
  `}
>
  {/* Black icon (default) */}
  <img
    src="/Assets/wishlist-black.png"
    alt="Fav"
    className={`w-full h-full object-contain transition-all ${
      location.pathname === "/wishlist" ? "opacity-0" : ""
    }`}
  />

  {/* White icon (active state) */}
  <img
    src="/Assets/wishlist-white.png"
    alt="Fav"
    className={`w-full h-full object-contain p-1.5 absolute top-0 left-0 transition-all ${
      location.pathname === "/wishlist" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
    }`}
  />
</div>

{/* Cart Icon */}
<div
  onClick={() => navigate("/cart")} // Add leading slash
  className={`
    group relative w-[30px] h-[30px] p-1.5 border flex rounded-full cursor-pointer
    ${location.pathname === "/cart" ? "bg-black" : "bg-white hover:bg-black"}
  `}
>
  <img
    src="/Assets/black-cart.png"
    alt="Cart"
    className={`w-full h-full object-contain transition-all ${
      location.pathname === "/cart" ? "opacity-0" : ""
    }`}
  />
  <img
    src="/Assets/white-cart.png"
    alt="Cart"
    className={`w-full h-full object-contain p-1.5 absolute top-0 left-0 transition-all ${
      location.pathname === "/cart" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
    }`}
  />
</div>


        
       
        </div>

      </div>

    
      <div>
        <Outlet />
      </div>
     
    </>
  );
}

export default Navsec;
