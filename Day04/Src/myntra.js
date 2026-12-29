import React from "react" ;
import ReactDOM from "react-dom/client" ;
import Card from "./components/Card";
import Header from "./components/Header";
import products from "./utils/dummy";


function App() {
    return (
        <>
            <Header/> 

            <div className="middle" style={{display:"flex",gap:"20px",flexWrap:"wrap"}}>
                {
                    products.map((product) => {
                        return <Card props = {product}/> ;//or we can write : <Cars cloth = {value.cloth} offer={value.offer}/>
                    })//products.map will return an array : [<Card/>,<Card/>,<Card/>,<Card/>,<Card/>] like this
                }             
            </div>
            
        </>
    ) 
    
}



const Root = ReactDOM.createRoot(document.getElementById('root')) ;
Root.render(<App/>) ;

// const filterbutton = document.getElementById("filter") ;
// filterbutton.addEventListener('click', () => {
//     products.sort((a,b)=>b.price-a.price) ;
// });

// Root.render(<App/>) ;


//WE should study React because React manipulates DOM most efficiently and we can keep our focus on UI design as DOM manipulation is handeled by React


//JSX number or string ko samajh jata h
//Here props is used as a key and not a object , the object's key is props and props key's are name , age etc.

/*- props is the name of the property (key).
- product is the value being passed.
- product contains the current object from the products array. 
function Card({props})
this is object destructuring
Destructuring extracts the props property from that object.*/


/*React receives:
{
    product: {
        cloth: "T-Shirt",
        offer: "40% OFF",
        img: "image-url"
    }
}

Access using props.product.cloth. */


/*Approach 2:
<Card {...product} />

function Card(props)

React receives:
{
    cloth: "T-Shirt",
    offer: "40% OFF",
    img: "image-url"
}

Access using props.cloth. */


/*
approach 3 :
<Card 
    cloth={product.cloth}
    name={product.name}
    offer={product.offer}
    img={product.img}
/> 
*/


//Modules are the things we are using again and again like functions
//It says keep each function in a separate file or module
//These functions kept in separate files are called components 