import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Socials from "./Socials";

function Details() {
  const sideProducts = [
    "/Assets/SideProd1.png",
    "/Assets/SideProd2.png",
    "/Assets/SideProd3.png",
  ];

  const [activeThumb, setActiveThumb] = useState(0);
  const [activeButton, setActiveButton] = useState(null);
  /* SIZE STATE */
const [activeSize, setActiveSize] = useState(null);
const sizes = ["XS", "S", "M", "L", "XL"];
const [activeIcon, setActiveIcon] = useState(null);
const icons = ["Add to cart", "Wishlist this"];


  return (
    <>
      <div className="flex flex-col gap-5 w-full">
        <div className="flex flex-row gap-20 w-full">

          {/* LEFT SECTION */}
          <div className="w-[741px] h-[748px] bg-[#F6F6F6] flex flex-row justify-between overflow-hidden">

            {/* SIDEBAR (joined thumbnails + buttons) */}
            <div className="flex flex-col gap-6 justify-center items-center ml-20">

              {/* Thumbnails */}
              {sideProducts.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setActiveThumb(index)}
                  className={`
                    w-[75px] h-[75px] cursor-pointer flex items-center justify-center rounded-[12.1px]
                    ${activeThumb === index ? "border border-black" : "hover:border hover:border-black"}
                  `}
                >
                  <img
                    src={img}
                    className="object-contain w-fit h-fit"
                    alt={`product-${index}`}
                  />
                </div>
              ))}

              {/* BUTTONS (joined in same column) */}
              <div className="flex flex-col gap-3">

                {/* UP BUTTON */}
                <button
                  onClick={() => setActiveButton("up")}
                  className={`
                    w-5 h-5 rounded-full flex items-center justify-center cursor-pointer
                    ${activeButton === "up" ? "bg-black" : "bg-white hover:bg-black"}
                  `}
                >
                  <img
                    src={activeButton === "up" ? "/Assets/Wup.png" : "/Assets/Bup.png"}
                    className="object-contain w-[7px] h-3"
                  />
                </button>

                {/* DOWN BUTTON */}
                <button
                  onClick={() => setActiveButton("down")}
                  className={`
                    w-5 h-5 rounded-full flex items-center justify-center cursor-pointer
                    ${activeButton === "down" ? "bg-black" : "bg-white hover:bg-black"}
                  `}
                >
                  <img
                    src={activeButton === "down" ? "/Assets/Wdown.png" : "/Assets/Bdown.png"}
                    className="object-contain w-[7px] h-3"
                  />
                </button>

              </div>
              
            </div>

            {/* MAIN DISPLAY IMAGE (unchanged) */}
            <img
              src="/Assets/ProdDetail.png"
              alt="Display Image"
              className="object-contain w-full h-full ml-28"
            />
          </div>


          {/* RIGHT PRODUCT DETAILS */}
          <div className="flex flex-col gap-5 w-[393px] h-[412px]">
             <div className="flex flex-row gap-3 items-center text-[14px] font-medium max-[768px]:pl-5">
          <Link to="/home" className="text-[#807D7E] hover:text-black">Home</Link>
          <img src="/Assets/AroW.png" className="object-contain w-1 h-2.5" />
          <span>Cloth Detail</span>
        </div>
            <span className="text-black text-[34px] font-semibold">
              Raven Hoodie With Black colored Design
            </span>
            <div className="flex flex-row gap-1.5 items-center">
               <span className="text-yellow-300 text-[20px]">★</span>
                  <span className="text-black font-sans text-[11px]">4.3</span>
                  <img src="/Assets/BVector.png" className="w-4 h-3" />
                  <span className="text-black font-sans text-[11px]">(200)</span>
            </div>
          {/* { SIZE BOXES } */}
<span className="font-thin text-[16px] text-[#3F4646]">Select Size</span>

<div className="flex flex-row gap-4 items-center">
  {sizes.map((size, index) => (
    <button
    
      onClick={() => setActiveSize(index)}
      className={`
        flex items-center justify-center w-[35px] h-[35px] text-[13px] 
        font-medium rounded-xl border border-[#3C4242] shadow-md
        transition-all duration-200
        ${
          activeSize === index
            ? "bg-[#3C4242] text-white border-[#3C4242]"
            : "bg-white text-black hover:bg-[#3C4242] hover:text-white"
        }
      `}
    >
      {size}
    </button>
  ))}
</div>
<span className="text-[14px] font-bold text-[#3C4242] pt-5">$63.00</span>
<div className="flex flex-row gap-4 items-center mt-5">
  {icons.map((icon, wish) => (
<button
onClick={() => setActiveIcon(wish)}
className={`
flex items-center justify-center w-[151px] h-10
text-[14px] font-medium border border-black rounded-3xl
transition-all duration-200
${
  activeIcon === wish
  ? "bg-black text-white"
  : "bg-white text-black hover:bg-black hover:text-white"
}
`}
>
  {icon}
</button>
))}
</div>

          </div>
        
        </div>
        <div className="flex flex-col gap-10  ml-25 mt-15">
          <div className="flex flex-row gap-4 items-center">
          <div className="h-[25px] w-0.5 bg-black rounded-2xl"></div>
          <div className="font-bold text-black text-[30px]">Reviews</div>
          <div className="flex flex-row items-center gap">
           <img src="/Assets/BVector.png" className="w-4.5 h-3.5" />
                  <span className="text-black font-sans text-[13px]">(200)</span>
                  </div>
        </div>
        <div className="flex flex-col gap-3 ">
          <div className="flex flex-row gap-2 items-center">
          <img 
          src="/Assets/Review1.png"
          className="w-[47px] h-[47px] rounded-[50%]"
          />
          <span className="text-black text-[18px] font-bold">John Doe</span>
             <span className="text-yellow-300 text-[23px]">★</span>
                  <span className="text-black font-sans text-[13px]">4.3</span>
        </div>
        <span className="text-black font-normal text-[16px] w-[1180px]">This is a riview written by ashim kafle and ashim kafle apparenty
          thinks this cloth and amazing and everybody should by it!!!, I rate it 4/5This 
          is a riview written by ashim kafle and ashim kafle apparenty thinks this cloth and 
          amazing and everybody should by it!!!, I rate it 4/5

        </span>
        </div>
             <div className="flex flex-col gap-3 ">
          <div className="flex flex-row gap-2 items-center">
          <img 
          src="/Assets/Review2.png"
          className="w-[47px] h-[47px] rounded-[50%]"
          />
          <span className="text-black text-[18px] font-bold">John Doe</span>
             <span className="text-yellow-300 text-[23px]">★</span>
                  <span className="text-black font-sans text-[13px]">4.3</span>
        </div>
        <span className="text-black font-normal text-[16px] w-[1180px]">This is a riview written by ashim kafle 
          and ashim kafle apparenty thinks this cloth and amazing and everybody should by it!!!, 
          I rate it 4/5This is a riview written by ashim.

        </span>
        </div>
             <div className="flex flex-col gap-3 ">
          <div className="flex flex-row gap-2 items-center">
          <img 
          src="/Assets/Review3.png"
          className="w-[47px] h-[47px] rounded-[50%]"
          />
          <span className="text-black text-[18px] font-bold">John Doe</span>
             <span className="text-yellow-300 text-[23px]">★</span>
                  <span className="text-black font-sans text-[13px]">4.3</span>
        </div>
        <span className="text-black font-normal text-[16px] w-[1180px]">
          This is a riview written by ashim kafle and ashim kafle apparenty thinks.

        </span>
        </div>
             <div className="flex flex-col gap-3 ">
          <div className="flex flex-row gap-2 items-center">
          <img 
          src="/Assets/Review4.png"
          className="w-[47px] h-[47px] rounded-[50%]"
          />
          <span className="text-black text-[18px] font-bold">John Doe</span>
             <span className="text-yellow-300 text-[23px]">★</span>
                  <span className="text-black font-sans text-[13px]">4.3</span>
        </div>
        <span className="text-black font-normal text-[16px] w-[1180px]">This is a riview written by ashim kafle and 
          ashim kafle apparenty thinks this cloth and amazing and everybody should by it!!!, 
          I rate it 4/5This is a riview written by ashim.

        </span>
        </div>
           
</div>
  <div className="flex mt-20"><Socials /></div>
         
      </div>
      <Outlet />
    
    </>
  );
}

export default Details;
