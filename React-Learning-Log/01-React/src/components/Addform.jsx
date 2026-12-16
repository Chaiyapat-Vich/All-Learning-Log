import { useState } from 'react'
import './Addform.css'

export default function AddForm({data, setData}) {
    const [name,setName] = useState("")
    const [gender,setGender] = useState("male")

    function saveData(e) {
        e.preventDefault()
        const user = {
            id:crypto.randomUUID(),
            name:name,
            gender:gender
        }
        setData([...data,user])
        setName("")
        setGender("male")
        
    }
    return (
        <section>
            <form onSubmit={saveData}>
                <label>Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option>male</option>                    
                    <option>female</option>                    
                </select>
                <button className="btn-save" type="submit" disabled={name.trim()===""}>Submit</button>
            </form>            
        </section>
    )
}