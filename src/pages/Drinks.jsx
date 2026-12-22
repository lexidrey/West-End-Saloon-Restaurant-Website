import "../styles/food.css";
import DrinksBanner from "../components/DrinksBanner";
import DrinkCategories from "../components/DrinkCategories";
import { Outlet, useLocation } from "react-router-dom";

function Drinks() {
  const location = useLocation();
  const isDrinksHome = location.pathname === "/drinks";
  const currentPage = location.pathname;
  let title = "";
  let titleClass = "";
  if (currentPage === "/drinks") {
    title = "Drinks";
    titleClass = "short-title";
  } else if (currentPage === "/drinks/draft-beer") {
    title = "Draft Beer";
    titleClass = "medium-title";
  } else if (currentPage === "/drinks/bottled-beer") {
    title = "Bottled Beer";
    titleClass = "long-title";
  } else if (currentPage === "/drinks/cocktails") {
    title = "Cocktails";
    titleClass = "medium-title";
  } else if (currentPage === "/drinks/wine") {
    title = "Wine";
    titleClass = "short-title";
  } else if (currentPage === "/drinks/nonalcoholic-beverages") {
    title = "Nonalcoholic Beverages";
    titleClass = "really-long-title";
  } else if (currentPage === "/drinks/seasonal-specials") {
    title = "Seasonal Specials";
    titleClass = "long-title";
  }
  return (
    <>
      <DrinksBanner title={title} titleClass={titleClass} />

      {isDrinksHome && <DrinkCategories />}

      <Outlet />
    </>
  );
}

export default Drinks;
