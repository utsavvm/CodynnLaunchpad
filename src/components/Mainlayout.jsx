import Brands from "../pages/Brands";
import Others from "../pages/Others";
import Popular from "../pages/Popular";
import Recommended from "../pages/Recommended";
import Shops from "../pages/Shops";
import Socials from "../pages/Socials";

function Mainlayout() {
  return (
    <div className=" flex flex-col gap-30 ">
    <Recommended />
    <Popular />
    <Brands />
    <Shops />
    <Others />
    <Socials />


    </div>
  );
}
export default Mainlayout;