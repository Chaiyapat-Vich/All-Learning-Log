import menu from '../assets/menu.svg'
import "./Header.css"

/* const myStyle = {
    color:"red"
} */

function Header() {
    return (
        <nav>
            <span>
                <img src={menu} alt="logo" width={50} height={50}/>
                <h1>MyLearning React</h1>
            </span>

            <span className='menu'>
                <button>Home</button>
                <button>About</button>
                <button>Contact</button>
            </span>
            
            <button>Light/Dark</button>
            
        </nav>
    )
}

export default Header;