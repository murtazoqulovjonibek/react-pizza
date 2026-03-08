import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

type MainLayoutProps = {
  totalPrice: number
  totalItems: number
}

const MainLayout = ({ totalPrice, totalItems }: MainLayoutProps) => {
  return (
    <>
      <Navbar totalPrice={totalPrice} totalItems={totalItems} />
      <Outlet />
    </>
  );
};

export default MainLayout;