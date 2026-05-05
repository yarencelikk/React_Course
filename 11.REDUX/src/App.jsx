import { useState } from "react";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment } from "./redux/counterSlice";
import UserList from "./UserList";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import NotFoundPage from "./pages/NotFoundPage";
import Header from "./components/Header";
import EmployeeAbout from "./pages/EmployeeAbout";
import CompanyAbout from "./pages/CompanyAbout";
import ProductDetails from "./pages/ProductDetails";
//Routes Route

function App() {
  // const dispatch = useDispatch();
  // const {value} = useSelector((store)=> store.counter);
  // console.log(value)

  return (
    <div>
      {/* <div>{value}</div>
   <div><button onClick={()=>dispatch(increment())}>Arttır</button>
   <button onClick={()=>dispatch(decrement())}>Azalt</button></div> */}
      {/* <UserList/> */}
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} >
          <Route path='employee' element={<EmployeeAbout/>}/>
          <Route path='company' element={<CompanyAbout/>}/>
        </Route>
        <Route path="/products" element={<Products />} />
        <Route path="/product-details/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path='/*' element={<NotFoundPage/>}/>
      </Routes>
    </div>
  );
}

export default App;
