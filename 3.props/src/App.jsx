import { useState } from "react";
import "./App.css";
import Product from "./product";
import Container from "./Container";

function App() {
  // const productName = "Buzdolabı";

  return (
    <>
      {/* <Product ProductName="Ayakkabı" ProductPrice="3200 TL" /> */}
      {/* <hr /> */}
      {/* <Product ProductName="Pantolon" ProductPrice="1500 TL" /> */}
      {/* <hr /> */}
      {/* <Product ProductName={productName} ProductPrice="5000 TL" /> */}
      <Container>
        <Product ProductName="Telefon" ProductPrice={20500}  />
        <Product ProductName="Televizyon" ProductPrice={15000}  />
      </Container>
    </>
  );
}

export default App;
