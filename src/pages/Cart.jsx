import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Socials from "./Socials";

function Cart() {
  const [Count, setCount] = useState(1);

  return (
    <>
      <div className="flex flex-col ">
        
        {/* Breadcrumb */}
        <div className="flex flex-row gap-3 items-center text-[14px] font-medium pl-40 max-[768px]:pl-5">
          <Link to="/home" className="text-[#807D7E] hover:text-black">Home</Link>
          <img src="/Assets/AroW.png" className="object-contain w-1 h-2.5" />
          <span>Add To Cart</span>
        </div>

        <div className="flex flex-col gap-80">
          
          {/* Cart Section */}
          <div className="h-[581px] w-[877px] pl-40 flex flex-col gap-10 max-[768px]:pl-5">

            <span className="text-[28px] font-black font-inter text-[#FF6B00] mx-35">
              Cart
            </span>

            {/* SCALE WRAPPER — Makes responsive WITHOUT changing layout */}
            <div className="w-full ">
              <div className="origin-top-left scale-100 max-[1024px]:scale-[0.9] max-[768px]:scale-[0.75] max-[480px]:scale-[0.6]">

                {/* Your ENTIRE original 1239px layout */}
                <div className="w-[1239px] h-[696px] flex flex-col gap-10">

                  {/* Header */}
                  <div className="w-[1189px] h-[87px] bg-black flex items-center justify-between pl-30 pr-30 text-center text-[22px] font-semibold text-white">
                    <span>Product</span>

                    <div className="flex flex-row gap-20 pl-50">
                      <span>Quantity</span>
                      <span>Price</span>
                    </div>

                    <div className="flex flex-row gap-20">
                      <span>Ship</span>
                      <span>Total</span>
                    </div>
                  </div>

                  {/* PRODUCT ROWS — EXACTLY SAME LAYOUT */}
                  {[1, 2, 3, 4].map((item, i) => (
                    <div
                      key={i}
                      className="flex flex-row items-center text-center gap-10 pl-10"
                    >
                      <img src="/Assets/Xmark.png" className="w-3.5 h-3.5" />

                      <div className="flex flex-row items-center justify-center">
                        <img
                          src="/Assets/Produc.png"
                          className="w-[110px] h-[110px]"
                        />

                        <div className="text-black text-[22px] font-bold w-[297px] h-[70px] flex flex-col gap-4 items-start pl-2.5">
                          <span>Blue Flower Print Crop Top</span>
                          <span>1200 NPR</span>
                        </div>
                      </div>

                      <div className="w-[106px] h-9 bg-[#f3f2f2] rounded-2xl text-[12px] text-[#3C4242] flex flex-row p-4 items-center justify-center gap-4">
                        <button onClick={() => setCount(Count > 1 ? Count - 1 : 1)}>-</button>
                        <span>{Count}</span>
                        <button onClick={() => setCount(Count + 1)}>+</button>
                      </div>

                      <span className="text-black text-[22px] font-bold">1200 NPR</span>
                      <span className="text-[#06D527] text-[22px] font-bold pl-15">Free</span>
                      <span className="text-black text-[22px] font-bold">1200 NPR</span>
                    </div>
                  ))}

                </div>
              </div>
            </div>
          </div>

          {/* Grey BG */}
          <div className="w-full h-[368px] bg-[#F6F6F6] flex flex-row">
            <div className="w-[975px] h-[368px] flex flex-col items-start p-20 gap-8">
              <span className="text-[24px] text-black font-semibold"
              >Discount  Codes</span>
              <span 
              className="text-[15px] text-[#807D7E] font-normal"
              >Enter your coupon code if you have one</span>
             <div className="w-[365px] h-[43px] flex overflow-hidden rounded-xl">
  <input
    type="text"
  
    className="bg-white p-2 text-md outline-none w-[204px] h-full"
  />

  <button className="bg-black w-[161px] h-full text-white text-sm font-semibold">
    Apply Coupon
  </button>
</div>
 </div>
 <div className="w-[465px] h-auto bg-[#F3F3F3] items-center  flex flex-col gap-10">
  <div className="w-[283px] h-[133px] flex flex-col gap-5 pt-14">
<div className="flex flex-row justify-between w-full">
  <span className="text-[#3C4242] text-[18px] font-medium">Sub Total </span>
  <span className="text-[#3C4242] text-[18px] font-medium">$513.00</span>
</div>
<div className="flex flex-row justify-between w-full">
  <span className="text-[#3C4242] text-[18px] font-medium">Shipping</span>
  <span className="text-[#3C4242] text-[18px] font-medium">$5.00</span>
</div>
</div>
<div className="w-[283px] flex flex-row justify-between">
  <span className="text-[#3C4242] text-[18px] font-bold">Grand Total</span>
   <span className="text-[#3C4242] text-[18px] font-bold">$518.00</span>
</div>
<div className="w-full h-px bg-[#BEBCBD]"></div>
<div className="w-[239px] h-[46px] rounded-3xl bg-black items-center justify-center flex cursor-pointer">
  <span className="text-[16px] font-medium text-white">Proceed to checkout</span>
</div>
 </div>

          </div>
          
         
        </div>
        <div className="mt-40"></div>
         <Socials />
      </div>

      <Outlet />
    </>
  );
}

export default Cart;
