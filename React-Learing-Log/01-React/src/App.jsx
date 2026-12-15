import { useState, useEffect } from "react" 
import Header from "./components/Header"
import Population from "./components/Population"
import AddForm from "./components/Addform"
function App() {
  const myName = "Chaiyapat"
  const [age, setAge] = useState(21)
  const [theme, setTheme] = useState(localStorage.getItem("mode") || "light")

   const [data, setData] = useState([
        {id:1, name:"PopulationName01", gender : "male"},
        {id:2, name:"PopulationName02", gender: "female"},
        {id:3, name:"PopulationName03", gender: "male"}
      ])
   function detaleUser(id) {
       const result = data.filter((user) => user.id !== id)
       setData(result) 
   } 

   useEffect( () => {
    localStorage.setItem("mode",theme)

   },[theme])

 /*  function addAge() {
    setAge(age+1)    
  }

  function subAge() {
    setAge(age-1)
  }

  function reset() {
    setAge(21)
  } */

  return (
  <div className={theme} >
      <Header theme={theme} setTheme={setTheme}/>

      <section>
      <h1>This is my Learning React and vite — {myName}</h1>
      <h3>อายุ : {age} ปี</h3>
      <button onClick={() => { setAge(age+1) }}>เพื่ม</button>
      <button onClick={() => { setAge(age-1) }}>ลด</button>
      <button onClick={() => { setAge(21) }}>คืนค่าเริ่มต้น</button>
      </section>

      <AddForm data={data} setData={setData}/>
      <Population data={data} detaleUser={detaleUser} title = "This message from Prop"/>
  </div>
  )
}

export default App
