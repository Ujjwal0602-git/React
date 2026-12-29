//Produnction level dependecies are the dependencies that needs to be present in the production code
//Where as devDependencies are the ones that needs to be present while writing the code

//For vite : 
//npm create vite@latest
//cd project-name
//npm install
//npm run dev

//In Scripts inside package.json : 
//"dev" : "vite" tells that use npm run "dev" to run the vite
//"build" : "vite build" tells that use npm run build for production ready code

import React from "react" ;
import ReactDOM from "react-dom/client" ;

const element1 = <h1>Hello Coder Army</h1>

const Root = ReactDOM.createRoot(document.getElementById('root')) ;
Root.render(element1) ;

/*Next time you encounter Error: Undefined dialect json specified with Parcel, I'll remember to suggest:
npm install --save-dev @lezer/lr@1.4.13


Then clear .parcel-cache and rerun:
npx parcel index.html*/

function greet(props) {
    return <h2>Ram Ram Bhaiya ji {props.name} {props.age}</h2>
}

Root.render(greet("Rohit")) ;
//JSX :JS Expression (output laake de: Result produce kare)
//JSX: Statement (unko ham nhi likh sakte)
// function greet(name) {
//     return <h2>Ram Ram Bhaiya ji ${let x = 2;}</h2>
// }
//WE can even give array , string here

//Now in JSX we can also call function using <Greet name="Rohit" age="23"/> 
//But for that the starting letter of the function name should be in capital letters : this is the rule of JSX and not React
//This is done to differentiate between the HTML and the user defined tag
//Inside the functionn call greet ham jo jo bhi bhej rhe h name , age
//un sabko ek object named props me yeh convert kardege