import { BrowserRouter, Route, Routes } from "react-router-dom";
import Card from "./pages/card";
import Home from "./pages/home";
import Restaurant from "./pages/restaurant";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getRestaurants } from "./redux/actions/restaurantActions";
import { getCard } from "./redux/actions/cartactions";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch (getRestaurants())
    dispatch(getCard())
  } , [])
  return (
    <BrowserRouter>
      <div  className="min-h-screen flex flex-col">
        <Header />
        <main  className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/card" element={<Card />} />
        </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
