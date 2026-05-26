const Navbar = () => {
  return (
    <nav className = "bg-black text-white flex justify-between items-center p-4 h-20 text-sm md:text-[15px] font-medium text-nowrap">
       
        
        <img src = "/logo.png" alt ="Logo" className = "w-30 brightness-125 cursor-pointer"/>
        

        <ul className ="hidden xl:flex space-x-6">
            <li className = "cursor-pointer hover:text-red-600">Home</li>
            <li className = "cursor-pointer hover:text-red-600">TV Shows</li>
            <li className = "cursor-pointer hover:text-red-600">Movies</li>
            <li className = "cursor-pointer hover:text-red-600">Anime</li>
            <li className = "cursor-pointer hover:text-red-600" >Games</li>
            <li className = "cursor-pointer hover:text-red-600">New and Popular</li>
            <li className = "cursor-pointer hover:text-red-600" >Upcoming</li>
        </ul>
        <div className = "flex items-center space-x-4 relative">
            <div className = " hidden md:inline-flex relative">
                <input type ="text"  className = "px-4 py-2 rounded-full min-w-72 pr-10 outline-nome bg-[#333333]" placeholder= "search..."/>
                <search/>
            </div>
            <button className = "bg-red-600 px-5 py-2 text-white cursor-pointer">Get AI Movie Picks</button>
            <button className = "border  px-4 py-2 text-white cursor-pointer">Sign In</button>

        </div>
    </nav>
  )
}

export default Navbar
