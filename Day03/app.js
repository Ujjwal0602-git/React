import React from "react" ;
import ReactDOM from "react-dom/client" ; 

// const element = React.createElement("h1",{id:"first" , className:"Rahul" , style: {backgroundColor:"blue" , color : "white" , fontSize: "30px"}},"Hello Coder Army") ;
// const element2 = React.createElement("h2",{id:"second" , className:"Rohit" , style: {backgroundColor:"pink" , color : "white" , fontSize: "25px"}},"Kaise hoa aap sab log") ;

// const div1 = React.createElement('div',{},[element,element2]) ;
// const root = ReactDOM.createRoot(document.getElementById('root')) ;

// root.render(div1) ;
//firstly run :
//npm init -y
//npm install -D parcel
//npm install react react-dom
//npx parcel index.html
//npx parcel build index.html
//if the code does not work remove app from json file


//parcel cache is installed after first time running the code it reduces the running time by storing the cached data in it
//npx parcel index.html      to build the website
//npxparcel build index.html      to build the production ready code
//now use the production ready html and js files from dist
//Now dist contains the most optimised js and html files , you can deploy them on netlify

//                    React                      Render
//React.createElement() => react element(JSObject) => HTML Element


//JSX : JavaScript XML : HTML code direct js file ke andar likh sakte h
const newelement = <h1>Hello Coder Army</h1> //This is the part of JSX and not react
const root = ReactDOM.createRoot(document.getElementById('root')) ;
root.render(newelement) ;
//JSX is not the part of React

//React.createElement creates a JS oobject  and when we render it then it is converted to HTML element
//babel : already contained in node modules converts the XML code code into React code

//  babel                   React                       Render
//JSX => React.createElement() => react element(JSObject) => HTML Element

//For multiple elements we can do : 
const names = "Rohit" ;
//JSX ke andar ham JS ke expressions ko bhi daal sakte h using {}
const obj = {
    age: 23 ,
    salary: 60 
}
//we can also create our own attribut like :   money="Hello"

const newele = (
    <>
        <h1 id="first" className="second" honey="23">Hello Coder Army {names}</h1>
        <h2 money="Hello" bunny={24}>Maja aaya Mujhe {obj.age}</h2>
    </>
)
root.render(newele) ;
//The variables created by us using honey = "23" is in string form , now if we want to use in
//number format then we can use {23} , {} says that it contains any JS expression
//{} means iske andar aap JS ka koi expression likhne vaale ho

const obj2 = {
    backgroundColor:"black",
    color:"pink" ,
    fontSize: "30px"
} 

const another = (
    <h1 style = {obj2}>Aur kese ho</h1>
)
//we can also write it as :
const ele2 = (
    <h2 style = {{backgroundColor:"black",color:"pink" ,fontSize: "30px"}}>Just another syntax</h2>
)
//Two {{}} one is of obj that contains style related data , and other is for that we have to place object in curly braces only
//One bracket is of the JS object and another is of that we are writing a JS object inside
//The object we are using above like const newelw are the React elements


//React Component
//Function Based Component

function greet() {
    return <h1>Aur bhai kesa hai</h1>
} ;

const meet = ()=>{
    return <h2>Hello</h2>
}

const ele3 = greet() ;
root.render(<>{ele3} {meet()}</>) ;