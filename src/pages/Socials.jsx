import { Link, Outlet } from "react-router-dom";

function Socials() {
    return(
        <>
        <div className="w-full bg-[#FF6B00] h-[393px] flex p-20">
  <div className="flex flex-col gap-5 text-center w-full">
    {/* Top Row: Logo, ECOMMERCE text, Links, Social Icons */}
    <div className="flex flex-wrap items-center justify-between w-full p-4">
      <img src="/Assets/Logoo.png" className="absolute object-contain" alt="Logo" />

      <span className="relative text-[34.5px] font-extrabold text-white p-6">
        ECOMMERCE
      </span>

      <div className="flex flex-wrap text-white text-[14px] font-inter font-normal gap-4 justify-center">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="flex flex-wrap gap-3 mt-2 justify-center">
        {["FB", "INSTA", "TWEET", "IN"].map((icon) => (
          <div
            key={icon}
            className="w-[37px] h-[37px] bg-white rounded-xl flex items-center justify-center"
          >
            <img
              src={`/Assets/${icon}.png`}
              className="object-contain w-fit h-fit"
              alt={icon}
            />
          </div>
        ))}
      </div>
    </div>

    {/* Divider Line */}
    <div className="w-full max-w-[1384px] h-[1px] bg-white opacity-50 relative mx-auto"></div>

    {/* Copyright */}
    <span className="text-white text-[18px] p-4 font-inter font-bold text-center">
      Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
    </span>
  </div>
</div>
<Outlet />
        </>
    )
}
export default Socials;