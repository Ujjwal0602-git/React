function Header() {
    return (
        <div className="heading">
            <img className="images" src="https://static.vecteezy.com/system/resources/previews/050/816/835/non_2x/myntra-transparent-icon-free-png.png" height="80px" width="80px" />

            <div className="option">
                <button className="but">Men</button>
                <button className="but">Women</button>
                <button className="but">Kids</button>
                <button className="but">Home and Living</button>
                <button className="but">Beauty</button>
                <button className="but">Studio</button>
            </div>

            <input className="searchbar" placeholder = "Search Products brands and more"/>

            <div className="profile" > 
                <button className="pro" id="filter">Filter</button>
                <button className="pro" >Profiles</button>
                <button className="pro" >Wishlist</button>
                <button className="pro" >Bag</button>
            </div>
        </div>
    )
}


export default Header ;
//To export the function write this