import { useState } from 'react'
import User from './User.jsx'

function Population({data = [], title, detaleUser}) { /* กันError */
      const [show, setShow] = useState(true)
  

    return (
        <section className="population">
        <h2>Population Info</h2>
        <h3>Population : {data.length}</h3>
        <button onClick={() => { setShow(show ? false : true )}}>{show ? "ปิดการแสดง" : "แสดง"}</button>
        <ul>

          {show && data.map((item) => (
            <User key={item.id} item={item} detaleUser={detaleUser} />
          ) )}
        </ul>

        <h2>Message : {title} </h2>
      </section>
    )
}

export default Population