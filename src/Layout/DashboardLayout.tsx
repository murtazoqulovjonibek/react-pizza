import { useState } from "react"
import DashboardNavbar from "../components/DashboardNavbar"
import Dashboard from "../pages/Dashboard"

type DashboardLayoutProps = {
  getPizzas: () => void
}

const DashboardLayout = ({ getPizzas }: DashboardLayoutProps) => {
  const [search, setSearch] = useState("")

  return (
    <>
      <DashboardNavbar getPizzas={getPizzas} setSearch={setSearch} />
      <Dashboard search={search} />
    </>
  )
}

export default DashboardLayout