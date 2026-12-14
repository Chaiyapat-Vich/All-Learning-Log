import { useState } from "react" 
import Header from "./components/Header"
import Population from "./components/Population"
import AddForm from "./components/Addform"
function App() {
  const myName = "Chaiyapat"
  const [age, setAge] = useState(21)

   const [data, setData] = useState([
        {id:1, name:"PopulationName01", gender : "male"},
        {id:2, name:"PopulationName02", gender: "female"},
        {id:3, name:"PopulationName03", gender: "male"}
      ])
   function detaleUser(id) {
       const result = data.filter((user) => user.id !== id)
       setData(result) 
   } 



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
    <>
      <Header/>

      <section>
      <h1>This is my Learning React and vite — {myName}</h1>
      <h3>อายุ : {age} ปี</h3>
      <button onClick={() => { setAge(age+1) }}>เพื่ม</button>
      <button onClick={() => { setAge(age-1) }}>ลด</button>
      <button onClick={() => { setAge(21) }}>คืนค่าเริ่มต้น</button>
      </section>

      <Population data={data} detaleUser={detaleUser} title = "This message from Prop"/>

      <AddForm/>
    </>
  )
}

export default App
