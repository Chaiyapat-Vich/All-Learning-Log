function Header() {
    return(
        <>
            <nav>
                <ul className="uppercase tracking-wider flex gap-4 text-sl justify-center">
                    <li className=" hover:bg-blue-400 transition-colors p-1 rounded-sm" ><a href="Home">Home</a></li>
                    <li className=" hover:bg-blue-400 transition-colors p-1 rounded-sm"><a href="Start Here">Home</a></li>
                    <li className=" hover:bg-blue-400 transition-colors p-1 rounded-sm"><a href="Project">Project</a></li>
                    <li className=" hover:bg-blue-400 transition-colors p-1 rounded-sm"><a href="About me">About me</a></li>
                </ul>
            </nav>                        
        </>
    )
}

export default Header