import male from '../assets/male.svg'
import female from '../assets/female.svg'

function User({item, detaleUser}) {
    return (
        <>
            <li className={item.gender === "male" ? "male" : "female"}>
              <img className="list-img" src={item.gender === "male" ? male : female} width={50} height={50} alt={item.name}/>
              <span className="person-id">
                {item.id}
              </span>
              <span className="person-name">
                {item.name}
              </span>
              <span className="person-gender">
                {item.gender}
              </span>
              <span className="delete">
                <button onClick={() => detaleUser(item.id)}>Delete</button>
              </span>
              
            </li>
        </>
    )
}

export default User