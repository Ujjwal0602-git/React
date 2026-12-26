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