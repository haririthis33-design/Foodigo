import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link }  from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom';

const Navbar = ({setshowLogin}) => {
    const[menu, setMenu] = useState("home");
     const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { getTotalCartAmount, food_list } = useContext(StoreContext);
  const navigate = useNavigate();

  // 🔹 Toggle search input
  const handleSearchClick = () => {
    setShowSearch(prev => !prev);
  };

  // 🔹 Live filter (can be used anywhere)
  const filteredFood = food_list?.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 🔹 Navigate on Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/search?query=${searchQuery}`);
      setShowSearch(false);
    }
    

};

  return (
    <div className='navbar'>
        <Link to='/'><img src={assets.logo} alt="" className='logo' /></Link>
        <ul className={`navbar-menu ${showSearch ? "hide-menu" : ""}`}>
            <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>home</Link>
            <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu</a>
            <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
            <a href='#footer' onClick={()=>setMenu("contact us")} className={menu==="contact us"?"active":""}>contact us</a>
        </ul>
        <div className="navbar-right">
            <img onClick={handleSearchClick} src={assets.search_icon} alt=""/>
              {showSearch && (
          <input
            type="text"
            placeholder="Search food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="navbar-search-input"
          />
        )}
            <div className="navbar-search-icon">
                <Link to='/Cart'><img src={assets.basket_icon} alt=""/></Link>
                <div className={getTotalCartAmount()===0?"" :"dot"}></div>
            </div>
            <button onClick={()=>setshowLogin(true)}>sign in</button>

        </div>

    </div>
  )
}

export default Navbar
