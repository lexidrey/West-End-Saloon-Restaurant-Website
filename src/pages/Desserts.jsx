import "../styles/food.css";
import DessertsBanner from "../components/DessertsBanner";
import MenuItem from "../components/MenuItem";

const desserts = [
  {
    image: "/images/dessert-menu-items/peanut-butter-pie-cropped.JPG",
    name: "Peanut Butter Pie",
    description: "Peanut butter pie.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/cinnamon-roll-cheesecake-cropped.JPG",
    name: "Cinnamon Roll Cheesecake",
    description: "Cinnamon roll cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/red-velvet-cheesecake-cropped.JPG",
    name: "Red Velvet Cheesecake",
    description: "Red velvet cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/blueberry-crumb-cheesecake-cropped.JPG",
    name: "Blueberry Crumb Cheesecake",
    description: "Blueberry crumb cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/pistachio-cheesecake-cropped.JPG",
    name: "Pistachio Cheesecake",
    description: "Pistachio cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/smores-cheesecake-cropped.JPG",
    name: "S'mores Cheesecake",
    description: "S'mores cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/cherry-cheesecake-cropped.JPG",
    name: "Cherry Cheesecake",
    description: "Cherry cheesecake.",
    price: "$6.95",
  },
  {
    image:
      "/images/dessert-menu-items/reeses-peanut-butter-cup-cheesecake-cropped.JPG",
    name: "Reese's Peanut Butter Cup Cheesecake",
    description: "Reese's peanut butter cup cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/peach-crisp-cheesecake-cropped.JPG",
    name: "Peach Crisp Cheesecake",
    description: "Peach crisp cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/chocolate-malt-cheesecake-cropped.JPG",
    name: "Chocolate Malt Cheesecake",
    description: "Chocolate malt cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/pumpkin-roll-cropped.JPG",
    name: "Pumpkin Roll",
    description: "Pumpkin roll.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/pecan-pie-cheesecake-cropped.JPG",
    name: "Pecan Pie Cheesecake",
    description: "Pecan pie cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/pumpkin-cheesecake-cropped.JPG",
    name: "Pumpkin Cheesecake",
    description: "Pumpkin cheesecake.",
    price: "$6.95",
  },
  {
    image: "/images/dessert-menu-items/butterfinger-cheesecake-cropped.JPG",
    name: "Butterfinger Cheesecake",
    description: "Butterfinger cheesecake.",
    price: "$6.95",
  },
  {
    image:
      "/images/dessert-menu-items/peanut-butter-and-jelly-cheesecake-cropped.JPG",
    name: "Peanut Butter and Jelly Cheesecake",
    description: "Peanut butter and jelly cheesecake.",
    price: "$6.95",
  },
];

function Desserts() {
  let title = "Desserts";
  let titleClass = "medium-title";
  return (
    <>
      <DessertsBanner title={title} titleClass={titleClass} />

      <div className="food-subcategory-menu">
        {desserts.map((subcategory) => (
          <MenuItem
            image={subcategory.image}
            name={subcategory.name}
            description={subcategory.description}
            price={subcategory.price}
          />
        ))}
      </div>
    </>
  );
}

export default Desserts;
