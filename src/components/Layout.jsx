import { Outlet } from "react-router-dom";

import Header from "./Header";
import Description from "./Description";
import HoursLocation from "./HoursLocation";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      <Header />

      <Outlet />

      <Footer />
    </>
  );
}

export default Layout;
