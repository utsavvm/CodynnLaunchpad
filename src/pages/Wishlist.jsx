import { Link, Outlet } from "react-router-dom";
import Socials from "./Socials";

function Wishlist(){
    return(
        <>
         <div className="flex flex-col gap-5 pl-40">
            <div className="flex flex-row gap-3 items-center text-[14px] font-medium">
                <Link to="/home" className="text-[#807D7E] hover:text-black">Home</Link>
                <img 
                src="/Assets/AroW.png" 
                className="object-contain w-1 h-2.5"
                />
                <span>Wishlist</span>
                </div>
                <div className="flex flex-col gap-10 mx-35 h-[581px] w-[877px] ">
                <span className="text-[28px] font-black font-inter text-[#FF6B00] ">Wishlist</span>
                <div className="flex flex-row items-center text-center justify-between ">
                 
                    <img 
                    src="/Assets/Xmark.png"
                    className="w-3.5 h-3.5"
                    />
                    <div className="flex flex-row items-center justify-center pr-40">
                     <img 
                    src="/Assets/Produc.png"
                    className="w-[110px] h-[110px]"
                    />
                    <div className="text-black text-[22px] font-bold w-[297px] h-[70px] flex flex-col gap-4 items-start pl-2.5">
                    <span>
                        Blue Flower Print Crop Top 
                    </span>
                    <span>1200 NPR</span>
                    </div>
                   
                    </div>
                     <div 
                    className="w-[157px] h-[46px] text-white bg-black rounded-3xl text-[18px] font-medium items-center justify-center flex "
                    >Add to cart</div>


                </div>
                   <div className="flex flex-row items-center text-center justify-between ">
                 
                    <img 
                    src="/Assets/Xmark.png"
                    className="w-3.5 h-3.5"
                    />
                    <div className="flex flex-row items-center justify-center pr-40">
                     <img 
                    src="/Assets/Produc.png"
                    className="w-[110px] h-[110px]"
                    />
                    <div className="text-black text-[22px] font-bold w-[297px] h-[70px] flex flex-col gap-4 items-start pl-2.5">
                    <span>
                        Blue Flower Print Crop Top 
                    </span>
                    <span>1200 NPR</span>
                    </div>
                   
                    </div>
                     <div 
                    className="w-[157px] h-[46px] text-white bg-black rounded-3xl text-[18px] font-medium items-center justify-center flex "
                    >Add to cart</div>


                </div>
                   <div className="flex flex-row items-center text-center justify-between ">
                 
                    <img 
                    src="/Assets/Xmark.png"
                    className="w-3.5 h-3.5"
                    />
                    <div className="flex flex-row items-center justify-center pr-40">
                     <img 
                    src="/Assets/Produc.png"
                    className="w-[110px] h-[110px]"
                    />
                    <div className="text-black text-[22px] font-bold w-[297px] h-[70px] flex flex-col gap-4 items-start pl-2.5">
                    <span>
                        Blue Flower Print Crop Top 
                    </span>
                    <span>1200 NPR</span>
                    </div>
                   
                    </div>
                     <div 
                    className="w-[157px] h-[46px] text-white bg-black rounded-3xl text-[18px] font-medium items-center justify-center flex "
                    >Add to cart</div>


                </div>
                   <div className="flex flex-row items-center text-center justify-between ">
                 
                    <img 
                    src="/Assets/Xmark.png"
                    className="w-3.5 h-3.5"
                    />
                    <div className="flex flex-row items-center justify-center pr-40">
                     <img 
                    src="/Assets/Produc.png"
                    className="w-[110px] h-[110px]"
                    />
                    <div className="text-black text-[22px] font-bold w-[297px] h-[70px] flex flex-col gap-4 items-start pl-2.5">
                    <span>
                        Blue Flower Print Crop Top 
                    </span>
                    <span>1200 NPR</span>
                    </div>
                   
                    </div>
                     <div 
                    className="w-[157px] h-[46px] text-white bg-black rounded-3xl text-[18px] font-medium items-center justify-center flex "
                    >Add to cart</div>


                </div>
                </div>
            <Outlet />
            
        </div>
        <div className="mt-70">
        <Socials />
        </div>
        </>
    )
}
export default Wishlist;