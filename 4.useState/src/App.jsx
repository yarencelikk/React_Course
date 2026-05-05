import { useState } from "react";
import "./App.css";

function App() {
  //useState: hooks
  // const [firstName, setFirstName] = useState("Yaren");
  // const [names, setNames] = useState(["Yaren", "Alper", "Ayşenur"]);
  // const [userInfo, setUserInfo] = useState({
  //   name: "Yaren",
  //   surname: "Çelik",
  //   age: 24,
  // });
  // const [userInfo, setUserInfo] = useState({
  //   username: "ebayram",
  //   password: "12345",
  // });
  // const [show, setShow] = useState(true);

  // const handleChange = () => {
  //   debugger;
  //   setFirstName("Ayşenur");
  // };

  // console.log(names);

  // Bir state in durumu değiştiğinde o component yeniden render edilir.

  const [count, setCount] = useState(0);

  const arttir = () => {
    setCount(count + 1);
  }

  const azalt = () => {
    if(count > 0){
    setCount(count - 1);
    }
  }

  console.log("component render edildi");

  return (
    <>
      {/* <div>{firstName}</div> */}
      {/* <div> */}
        {/* <button onClick={()=>{setFirstName('Alper')}}>İsmi Değiştir</button> */}
        {/* <button onClick={handleChange}>İsmi Değiştir</button> */}
        {/* {names.map((name, index) => (
          <div key={index}>{name}</div>
        ))} */}
        {/* {userInfo.name} {userInfo.surname} {userInfo.age} */}
        {/* {show ? (
          <div>
            {userInfo.username} {userInfo.password}
          </div>
        ) : (
          <div> Bilgileri gösterme</div>
        )}
      </div> */}
      {count}
      <div><button onClick={arttir}>Arttır</button></div>
      <div><button onClick={azalt}>Azalt</button></div>


    </>
  );
}

export default App;
