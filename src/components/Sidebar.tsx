import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/UseAuth";

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation()

  const sidebarMenu = user?.email === "admin@gmail.com" ? [
    {name:"Mahsulotlar",icon:<img className="w-6 h-7" src="https://cdn-icons-png.flaticon.com/512/167/167486.png" alt="" />,path:'products'},
    {name:"Buyurtmalar",icon:<img className="w-6 h-7" src="https://static.vecteezy.com/system/resources/thumbnails/028/047/017/small/3d-check-product-free-png.png" alt="" />,path:'orders'},
    {name:"Yetkazilganlar",icon:<img className="w-7 h-8" src="https://png.pngtree.com/png-clipart/20221001/original/pngtree-shopping-cart-png-image_8648831.png" alt="" />,path:'delivered'},
  ] : [{name:"Mahsulotlar",icon:<img className="w-6 h-7" src="https://cdn-icons-png.flaticon.com/512/167/167486.png" alt="" />,path:'products'}]

    return (
      <div className="w-full border-r border-gray-100 h-full flex flex-col justify-between p-5">
        <div>
            <ul className="flex flex-col gap-2">
                {sidebarMenu.map((item,index)=>(
                    <li className={`${location.pathname==item.path && 'bg-white'} hover:-translate-y-1 duration-300 w-full flex items-center text-white border mb-2 font-medium text-lg`} key={index}>
                        <NavLink to={item.path} className={({ isActive }) =>`w-full flex items-center gap-3 mb-2 p-3 font-medium rounded-xl text-lg ${isActive ? "bg-black text-white" : "border border-black text-black"}`}>
                          <span className="text-xl">{item.icon}</span>{item.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    )
}

export default Sidebar