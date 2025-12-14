function Shops() {
    return (
        <>
        {/* {Shopies} */}
               
                {/* {Shop1} */}
                <div
                className="flex flex-col pl-30 gap-5">
                <div className="flex flex-row gap-8">
                    <div className="flex  w-[410px] h-[398px]">
                        <img
                        src="/Assets/Shop1.png" 
                        className=" absolute object-contain" />
                        <div 
                        className="relative flex flex-col gap-4 p-15 items-center text-white">
                         <span className="text-[28px] font-bold w-[130px] ">Hawaiian Shirts</span>
                         <span className="text-[18px] font-medium">UPTO 50% OFF</span>
                         <img 
                         src="/Assets/Darrow.png"
                         className="object-contain w-[30px] h-[27px]"/>
                         <button 
                         className="w-[107px] h-[35px] bg-transparent rounded-2xl border border-white cursor-pointer">
                            <span className="text-[12px]">Shop Now</span></button>       
                        </div>
                    </div>

                    {/* {Shop2} */}
                     <div className="flex items-center w-[410px] h-[398px]">
                        <img
                        src="/Assets/Shop2.png" 
                        className="absolute object-contain"/>
                          <div 
                        className="relative flex flex-col gap-4 left-48 p-15 items-center text-white">
                            <div className="w-[104px] h-[34px] rounded-sm bg-[#E14A40] justify-center flex items-center text-[12px] font-bold"
                            >Limited stock</div>
                         <span className="text-[28px] font-bold w-[130px] text-center">Skeleton 
                            <span className="ml-19 flex">Tee</span>
                            </span>
                         <span className="text-[18px] font-medium">UPTO 50% OFF</span>
                         <img 
                         src="/Assets/Darrow.png"
                         className="object-contain w-[30px] h-[27px] ml-6"/>
                         <button 
                         className="w-[107px] h-[35px] bg-transparent rounded-2xl border cursor-pointer border-white ml-6.5">
                            <span className="text-[12px]">Shop Now</span></button>       
                        </div>
                    </div>
                    {/* {Shop3} */}
                     <div className="flex items-center w-[410px] h-[398px]">
                        <img
                        src="/Assets/Shop3.png" 
                        className="absolute object-contain"/>
                         <div 
                        className="relative flex flex-col gap-4 left-48 p-15 items-center text-white">
                            <div className="w-[104px] h-[34px] rounded-sm bg-[#E14A40] justify-center flex items-center text-[12px] font-bold"
                            >Limited stock</div>
                         <span className="text-[28px] font-bold w-[130px] text-center">Skeleton 
                            <span className="ml-19 flex">Tee</span>
                            </span>
                         <span className="text-[18px] font-medium">UPTO 50% OFF</span>
                         <img 
                         src="/Assets/Darrow.png"
                         className="object-contain w-[30px] h-[27px] ml-6"/>
                         <button 
                         className="w-[107px] h-[35px] bg-transparent rounded-2xl border cursor-pointer border-white ml-6.5">
                            <span className="text-[12px]">Shop Now</span></button>       
                        </div>
                        
                    </div>
                </div>
                {/* {Shop4} */}
                <div className="flex flex-row gap-8">
                  <div className="flex items-center w-[644px] h-[398px]">
                        <img
                        src="/Assets/Shop4.png" 
                        className="absolute object-contain"/>
                        <div 
                        className="relative flex flex-col gap-4 pl-98 items-center text-center text-black">
                         <span className="text-[28px] font-bold w-[130px] ">Hawaiian Shirts</span>
                         <span className="text-[18px] font-medium">UPTO 50% OFF</span>
                         <img 
                         src="/Assets/DarrowB.png"
                         className="object-contain w-[30px] h-[27px]"/>
                         <button 
                         className="w-[107px] h-[35px] bg-transparent rounded-2xl border cursor-pointer border-black text-black">
                            <span className="text-[12px]">Shop Now</span></button>       
                        </div>
                    </div>
                    {/* {Shop5} */}
                     <div className="flex items-center w-[644px] h-[398px]">
                        <img
                        src="/Assets/Shop5.png" 
                        className="absolute object-contain"/>
                        <div 
                        className="relative flex flex-col gap-4 pl-98 items-center text-center text-black">
                         <span className="text-[28px] font-bold w-[130px] ">Hawaiian Shirts</span>
                         <span className="text-[18px] font-medium">UPTO 50% OFF</span>
                         <img 
                         src="/Assets/DarrowB.png"
                         className="object-contain w-[30px] h-[27px]"/>
                         <button 
                         className="w-[107px] h-[35px] bg-transparent rounded-2xl border cursor-pointer border-black text-black">
                            <span className="text-[12px]">Shop Now</span></button>       
                        </div>
                    </div>
                </div>
                </div></>
    )
}
export default Shops;