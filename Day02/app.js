const element = React.createElement("h1",{id:"first" , className:"Rahul" , style: {backgroundColor:"blue" , color : "white" , fontSize: "30px"}},"Hello Coder Army") ;

const root = ReactDOM.createRoot(document.getElementById('root')) ;

root.render(element) ;
//Now assume that we create another tag h2 and then when we try to add it using
//root.render(element2) ;
//Then we will see that element 1 disappears and only element 2 is present in root
//This is because render replaces the complete inner content of root with the element we are trying to insert in it

//To solve this problem we can take a div and we will place both the elements in that div and then we will render that div in the root
//const div1 = React.createElement('div',{},[element1,element2]) ;
//root.render(div1) ;

//In JSX
//we can write code in HTML Format

//problems for production ready code
//Now I have to load the React file from the network on the website server  , that is the problem 
//And if we write the code of React in our JS file then our file size becomes very large that is also the problem
//To upload such a large file is also the problem
//Now the whole code is also not of our use is also the problem
//Now the whole code we have written is also not of our use

//So optimize the code , remove comment and space  , 
//The main goal is to decrease the size of the file :so that it can easily be loaded and run
//So the bundler reads all our files , optimizes the code , remove spaces and comments , it takes the code of our use only from React and React DOM , and also use the useful part of the code written by us

//npm init : TO install parcel
//npm : Consider it the data base for all the JS related code , its an open source where anyone can contribute and anyone can use its content
//use npm init to initialise npm to install any package of npm
//use npm install parcel after npm init to install parcel in our system
//I asked for parcel but it downloaded all the node modules , Why ?
//Parcel uses all those other files to execute itself or parcel is dependent on all these files
//so nodemodules ke andar all those codes are present that will run parcel
