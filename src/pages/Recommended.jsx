import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link, Outlet } from "react-router-dom";

function Recommended() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // FIXED: slides array added
  const slides = [1, 2];

  return (
    <>
      {/* {Ad} */}
      <div className="w-full relative">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        >
          <SwiperSlide>
            <div className="relative">
              <img src="/Assets/product.png" className="w-full h-[657px]" />
              <div className="absolute flex flex-col w-150 gap-1 top-80 left-50 -translate-y-1/2 z-10">
                <span className="text-white text-[38px] font-medium">
                  T-shirt / Tops</span>
                  <span className="text-white text-[68px] font-extrabold">
                 Summer Value Pack</span>
                  <span className="text-white text-[38px] font-medium">
                  cool / colorful / comfy</span>
                  <div className=" flex w-[218px] h-[59px] rounded-4xl  bg-white items-center justify-center">
                    <span className="text-[24px] font-semibold text-black">
                      Shop Now
                    </span>

                  </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="relative">
              <img src="/Assets/product.png" className="w-full h-[657px]" />
              <span className="absolute top-1/2 left-50 -translate-y-1/2 z-10">
              
              </span>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* Left arrow */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute left-5 top-1/2 -translate-y-1/2 z-10"
        >
          <img src="/Assets/LeftA.png" alt="Left" />
        </button>

        {/* Right arrow */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute right-5 top-1/2 -translate-y-1/2 z-10"
        >
          <img src="/Assets/RightA.png" alt="Right" />
        </button>

        {/* Pagination bars */}
        <div className="absolute bottom-4 w-full flex justify-center gap-0.5 z-10">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`
                w-[60px] h-2 transition-all duration-500 ease-in-out
                ${activeIndex === idx ? "bg-[#FF6B00]" : "bg-gray-300"}
                ${idx === 0 ? "rounded-l-sm" : "rounded-r-sm"}
              `}
            ></div>
          ))}
        </div>
      </div>

      {/* {Recommended section} */}
      <div className="flex flex-col pl-30 gap-10">
        <div className="flex flex-row gap-4 items-center">
          <div className="h-[25px] w-0.5 bg-[#FF6B00] rounded-2xl"></div>
          <div className="font-bold text-[#FF6B00] text-[30px]">Recommended</div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Grid1 */}
          
          <div className="overflow-hidden w-[354px] h-[450px] flex flex-col gap-0 cursor-pointer">
            <img src="/Assets/Product-img.png" alt="Product image" className="w-[354px] h-fit" />
            <Link to="/detail">
            <div className="flex flex-row gap-35 bg-black w-[354px] h-[98px] p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-white font-extralight text-[14px] w-[150px]">
                  CREASED BLACK EFFECT SHIRT
                </span>
                <div className="flex flex-row gap-1.5 items-center">
                  <span className="text-white font-inter text-[16px]">800USD</span>
                  <span className="text-yellow-300 text-[28px]">★</span>
                  <span className="text-white font-sans text-[11px]">4.3</span>
                  <img src="/Assets/Rate.png" className="w-4 h-3" />
                  <span className="text-white font-sans text-[11px]">(200)</span>
                </div>
              </div>
              <div className="h-[60px] w-[41px] bg-[#FF6B00] p-3 flex items-center justify-center rounded-3xl">
                <span className="text-white text-2xl">+</span>
              </div>
            </div>
            </Link>
          </div>

          {/* Grid2 */}
          <div className="overflow-hidden w-[354px] h-[450px] flex flex-col gap-0 cursor-pointer">
            <img src="/Assets/Product-img.png" alt="Product image" className="w-[354px] h-fit" />
            <Link to="/detail">
            <div className="flex flex-row gap-35 bg-black w-[354px] h-[98px] p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-white font-extralight text-[14px] w-[150px]">
                  CREASED BLACK EFFECT SHIRT
                </span>
                <div className="flex flex-row gap-1.5 items-center">
                  <span className="text-white font-inter text-[16px]">800USD</span>
                  <span className="text-yellow-300 text-[28px]">★</span>
                  <span className="text-white font-sans text-[11px]">4.3</span>
                  <img src="/Assets/Rate.png" className="w-4 h-3" />
                  <span className="text-white font-sans text-[11px]">(200)</span>
                </div>
              </div>
              <div className="h-[60px] w-[41px] bg-[#FF6B00] p-3 flex items-center justify-center rounded-3xl">
                <span className="text-white text-2xl">+</span>
              </div>
            </div>
            </Link>
          </div>

          {/* Grid3 */}
          <div className="overflow-hidden w-[354px] h-[450px] flex flex-col gap-0 cursor-pointer">
            <img src="/Assets/Product-img.png" alt="Product image" className="w-[354px] h-fit" />
            <Link to="/detail">
            <div className="flex flex-row gap-35 bg-black w-[354px] h-[98px] p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-white font-extralight text-[14px] w-[150px]">
                  CREASED BLACK EFFECT SHIRT
                </span>
                <div className="flex flex-row gap-1.5 items-center">
                  <span className="text-white font-inter text-[16px]">800USD</span>
                  <span className="text-yellow-300 text-[28px]">★</span>
                  <span className="text-white font-sans text-[11px]">4.3</span>
                  <img src="/Assets/Rate.png" className="w-4 h-3" />
                  <span className="text-white font-sans text-[11px]">(200)</span>
                </div>
              </div>
              <div className="h-[60px] w-[41px] bg-[#FF6B00] p-3 flex items-center justify-center rounded-3xl">
                <span className="text-white text-2xl">+</span>
              </div>
            </div>
            </Link>
          </div>
        </div>
      </div>
      <Outlet />
    </>
    
  );
}

export default Recommended;
