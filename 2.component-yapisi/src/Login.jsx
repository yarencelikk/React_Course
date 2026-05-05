import React from "react";

export const users = [
  {
    username: "enes",
    password: "1234",
  },
  {
    username: "ahmet",
    password: "5678",
  },
];

//fragment: birden fazla element döndürmek istediğimizde kullanırız. div ile sarmalamak yerine fragment kullanarak gereksiz div'lerden kurtulmuş oluruz. Fragment, React'ın bir özelliğidir ve JSX içinde kullanılabilir. Fragment, boş bir etiket olarak temsil edilir ve herhangi bir HTML öğesi oluşturmaz. Fragment, birden fazla elementin tek bir parent element altında gruplanmasını sağlar.
function Login() {
  return (
    <>
      <div>
        <div>
          <p>Kullanıcı Adınız</p>
          <input type="text" />
        </div>
        <div>
          <p>Şifreniz</p>
          <input type="password" />
        </div>
        <button>Giriş Yap</button>
      </div>
    </>
  );
}

export default Login;
