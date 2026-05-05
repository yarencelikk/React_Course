import { use, useEffect, useState } from 'react'
import './App.css'

function App() {

  const[firstName,setFirstName]=useState("");
  const[lastName,setLastName]=useState("");
  useEffect(() => {
    console.log("her zaman çalışır")
  })

  useEffect(() => {
    console.log("ilk render  edildiğinde çalışır.")
  }, [])

    useEffect(() => {
    console.log("ilk render  edildiğinde ve FİRSTNAME state değeri değiştiğinde çalışır.")
  }, [firstName])

  useEffect(() => {
    console.log("ilk render  edildiğinde ve LASTNAME veya LASTTNAME state değeri değiştiğinde çalışır.")
  }, [firstName,lastName])

  return (
    <>
     <div><button onClick={() => setFirstName("Enes")}>Adı Değiştir</button></div>
     <div><button onClick={() => setLastName("Bayram")}>Soyadı Değiştir</button></div>
    </>
  )
}

export default App
