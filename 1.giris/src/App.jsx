import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  //Jsx: JavaScript XML {}
  //JavaScript kodları buraya gelecek
  // let a=15;
  // const firstName="Yaren";
  // const lastName="Çelik";
  // const fullName=firstName+" "+lastName;

  // let vize1=50;
  // let vize2=70;
  // let final=80;

  // let ortalama=(vize1*0.3)+(vize2*0.3)+(final*0.4);

  // let sonuc=true;
  let isimler = ["Yaren", "Ahmet", "Mehmet", "Ayşe"];

  return (
    //HTML kodları buraya gelecek
    <div>
      {/* <p>a değişkeninin değeri: {a}</p> */}
      {/* <p>Adım: {fullName}</p> */}
      {/* <p>Ortalama: {ortalama}</p> */}
      {/* {sonuc ? <p>Geçtiniz</p> : <p>Kaldınız</p>} */}
      {/* {(vize1+vize2)/2>=50 ? <p>Geçtiniz</p> : <p>Kaldınız</p>} */}
      {isimler.map((isim, index) => (
        <div
          style={{
            backgroundColor: "lightgray",
            border: "1px solid #ccc",
            margin: "5px",
            padding: "10px",
          }}
          key={index}
        >
          {isim}
        </div>
      ))}
    </div>
  );
}

export default App;
