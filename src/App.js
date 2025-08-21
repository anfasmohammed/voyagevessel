import { Routes,Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import PageNotFount from "./pages/PageNotFount";
import Plans from "./pages/Plans";
import Boats from "./pages/Boats";
import BoatDetails from "./pages/BoatDetails";
import Income from "./pages/Admin/Income"
import Reviews from "./pages/Admin/Reviews";
import Dashboard from "./pages/Admin/Dashboard";
import Boat from "./pages/Admin/Boat";
import AdminBoatDetails from "./pages/Admin/AdminBoatDetails";

function App() {
  return (
    <div className="absolute top-0 z-[-2]  w-screen bg-blue-500 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="about" element={<About/>}/>
      <Route path="*" element={<PageNotFount/>}/>
      <Route path="Plans" element={<Plans/>}/>
      <Route path="boats" element={<Boats/>}/>
      <Route path="boats/:id" element={<BoatDetails/>}/>

      <Route path="admin" element={<Dashboard/>}/>
      <Route path="income" element={<Income/>}/>
      <Route path="reviews" element={<Reviews/>}/>
      <Route path="boat" element={<Boat/>}/>
      <Route path="boat/:id" element={<AdminBoatDetails/>}/>
  

    </Routes>
    </div>
    
    
  );
}

export default App;
