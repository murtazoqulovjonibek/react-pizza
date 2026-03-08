import { Outlet } from "react-router-dom"
import Sidebar from "../components/Sidebar"

type DashboardProps = {
  search: string;
}

const Dashboard = ({ search }: DashboardProps) => {
  return (
    <div className="w-full h-158">
      <div className="flex">
        <div className="w-1/6 h-[657.5px]">
          <Sidebar />
        </div>
        <div className="w-5/6 h-[657.5px]">
          <Outlet context={{ search }} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard