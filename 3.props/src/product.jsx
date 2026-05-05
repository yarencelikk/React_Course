import React from "react";

function Product(props) {
    const { ProductName, ProductPrice } = props;//{productName:Ayakkabı,productPrice:3200 TL}
  return (
    <>
      <div>ÜRÜN BİLGİLERİ</div>
      <div>
        <div>İsim:{ProductName}</div>
        <div>Fiyat:{ProductPrice}</div>
      </div>
    </>
  );
}

export default Product;
