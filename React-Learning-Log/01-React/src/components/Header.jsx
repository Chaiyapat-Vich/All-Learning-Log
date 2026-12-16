import menu from '../assets/menu.svg'
import "./Header.css"
import { BsFillSunFill } from "react-icons/bs";
import { BsFillMoonStarsFill } from "react-icons/bs";


/* const myStyle = {
    color:"red"
} */

function Header({theme, setTheme}) {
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

                <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{theme === "light" ? <><BsFillMoonStarsFill size={15}/> "Dark" </> : <> <BsFillSunFill size={16}/> "Light" </>}</button> 

        </nav>
    )
}

export default Header;