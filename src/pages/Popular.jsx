import { Link, Outlet } from "react-router-dom";

function Popular() {
    return (
        <>
         {/* {Popular} */}
                 <div className="flex flex-col pl-30 gap-10">
        <div className="flex flex-row gap-4 items-center">
          <div className="h-[25px] w-0.5 bg-[#FF6B00] rounded-2xl"></div>
          <div className="font-bold text-[#FF6B00] text-[30px]">Popular</div>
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
export default Popular;