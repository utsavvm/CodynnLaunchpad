function Brands() {
    return (
        <>
         {/* {Brands} */}
                <div
                 className=" w-full h-[509px] text-center p-25 bg-black">
                <div 
                className="flex flex-col gap-10">
                <span
                 className="text-[#FF6B00] text-[50px] font-extrabold"
                 >Top Brands Deal
                 </span>
                <span 
                className="text-[22px] font-semibold text-white"
                >Up To <span 
                className="text-[#FBD103]"
                >60%</span> off on brands
                </span>
                  <div className="flex flex-row gap-8  justify-center">
                    {/* {Nike} */}
               <div
                className="w-[178px] h-[85.5px] p-3 rounded-xl bg-white flex items-center justify-center">
  <img
   src="/Assets/Nike.png" 
   className="object-contain" />
</div>
                {/* {H&M} */}
                <div className="w-[178px] h-[85.5px] p-3 rounded-xl bg-white flex items-center justify-center">
  <img 
  src="/Assets/H&M.png"
  className="object-contain" />
</div>
                {/* {Levis} */}
<div
                className="w-[178px] h-[85.5px] p-3 rounded-xl bg-white flex items-center justify-center">
  <img
   src="/Assets/Levis.png" 
   className="object-contain" />
</div>
                {/* {Polo} */}
                <div
                className="w-[178px] h-[85.5px] p-3 rounded-xl bg-white flex items-center justify-center">
  <img
   src="/Assets/Polo.png" 
   className="object-contain" />
</div>
                {/* {Puma} */}
              <div
                className="w-[178px] h-[85.5px] p-3 rounded-xl bg-white flex items-center justify-center">
  <img
   src="/Assets/Puma.png" 
   className="object-contain" />
</div>
                </div>
                </div></div>
        </>
    );
}
export default Brands;  