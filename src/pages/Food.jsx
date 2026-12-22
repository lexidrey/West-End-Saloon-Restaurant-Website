import "../styles/food.css";
import FoodBanner from "../components/FoodBanner";
import FoodCategories from "../components/FoodCategories";
import { Outlet, useLocation } from "react-router-dom";

function Food() {
  const location = useLocation();
  const isFoodHome = location.pathname === "/food";
  const currentPage = location.pathname;
  let title = "";
  let titleClass = "";
  if (currentPage === "/food") {
    title = "Food";
    titleClass = "short-title";
  } else if (currentPage === "/food/saloon-starters") {
    title = "Saloon Starters";
    titleClass = "long-title";
  } else if (currentPage === "/food/totally-fried") {
    title = "Totally Fried";
    titleClass = "long-title";
  } else if (currentPage === "/food/soup-and-salad") {
    title = "Soup & Salad";
    titleClass = "long-title";
  } else if (currentPage === "/food/entrees") {
    title = "Entrées";
    titleClass = "medium-title";
  } else if (currentPage === "/food/saloon-burgers") {
    title = "Saloon Burgers";
    titleClass = "medium-title";
  } else if (currentPage === "/food/chicken-sandwiches") {
    title = "Chicken Sandwiches";
    titleClass = "really-long-title";
  } else if (currentPage === "/food/steak-sandwiches") {
    title = "Steak Sandwiches";
    titleClass = "really-long-title";
  } else if (currentPage === "/food/sandwiches") {
    title = "Sandwiches";
    titleClass = "really-long-title";
  } else if (currentPage === "/food/sides") {
    title = "Sides";
    titleClass = "short-title";
  }
  return (
    <>
      <FoodBanner title={title} titleClass={titleClass} />

      {isFoodHome && <FoodCategories />}

      <Outlet />
    </>
  );
}

export default Food;
