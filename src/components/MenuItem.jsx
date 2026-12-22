function MenuItem({ image, name, description, price }) {
  return (
    <div className="subcategory-food-content">
      <div>
        <img className="subcategory-food-pic" src={image} alt={name} />
      </div>
      <div className="all-text-content">
        <div className="subcategory-menu-item-name">{name}</div>
        <p className="subcategory-menu-item-description">{description}</p>
        <div className="subcategory-menu-item-price">{price}</div>
      </div>
    </div>
  );
}

export default MenuItem;
