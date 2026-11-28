import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import FetchItems from "../components/fetchItems";
function App() {
  return (
    <>
      <Header></Header>
      <FetchItems/>
      <Outlet />
      <Footer></Footer>
    </>
  );
}

export default App;
