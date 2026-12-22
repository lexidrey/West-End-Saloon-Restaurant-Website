import "../styles/food.css";
import MenuItem from "../components/MenuItem";

const draftBeer = [
  {
    image: "/images/drink-menu-items/beer-cropped-2.jpg",
    name: "Coors Light",
    description: "Coors Light.",
    price: "$1.95",
  },
  {
    image: "/images/drink-menu-items/beer-cropped-2.jpg",
    name: "Corona",
    description: "Corona.",
    price: "$1.95",
  },
  {
    image: "/images/drink-menu-items/beer-cropped-2.jpg",
    name: "Guinness",
    description: "Guinness.",
    price: "$1.95",
  },
];

function DraftBeer() {
  return (
    <div className="food-subcategory-menu">
      {draftBeer.map((subcategory) => (
        <MenuItem
          image={subcategory.image}
          name={subcategory.name}
          description={subcategory.description}
          price={subcategory.price}
        />
      ))}
    </div>
  );
}

export default DraftBeer;
