import { useSelector } from "react-redux";
import Homeitem from "./Homeitem";

const Home = () => {
  const items = useSelector((store) => store.item);

  return (
    <main>
      <div className="items-container">
        {items.map((item) => (
          <Homeitem key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
};

export default Home;