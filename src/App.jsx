import { BrowserRouter, Route, Routes } from "react-router-dom";
import Map from "./pages/map/İndex";
import List from "./pages/list/İndex";
import Header from "./components/header/İndex";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getFlights } from "./redux/actions/İndex";
import Modal from "./components/modal/İndex";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getFlights());
  }, []);
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Map />} />
          <Route path="/list" element={<List />} />
        </Routes>

        <Modal />
      </main>
    </BrowserRouter>
  );
};

export default App;
