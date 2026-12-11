
import { useContext } from 'react';
import "./FoodDisplay.css";
import { StoreContext } from '../../context/StoreContext.jsx';
import FoodItem from '../FoodItem/Fooditem.jsx';

// eslint-disable-next-line react/prop-types
const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  const filteredFood = food_list.filter((item) => {
    return category === "All" || category === item.category;
  });

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>

      <div className="food-display-list">
        {filteredFood.map((item, index) => (
          <FoodItem
            key={item._id || index}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
