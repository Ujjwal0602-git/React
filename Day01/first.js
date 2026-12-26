//React is a library of JS
//It is for optimisation and making our work easy
//Jo kaam ham react se kar sakte h vahi kaam ham JS se bhi kar sakte h

// const header1 = document.createElement("h1") ;
// header1.innerText = "Hello Code Army" ;
// header1.style.backgroundColor="blue" ;
// header1.style.fontSize = "30px" ;
// header1.style.color = "white" ;

// const header2 = document.createElement("h2") ;
// header2.innerText = "Kaise ho aap sab log" ;
// header2.style.backgroundColor="black" ;
// header2.style.fontSize = "25px" ;
// header2.style.color = "white" ;

// const root = document.getElementById('root') ;
// root.append(header1) ;
// root.append(header2) ;

const ReactDOM = {
    render : function (element,root) {
        root.append(element) ;
    }
} 

const React = {
    createElement: function(tag,styles,children){
        const element = document.createElement(tag) ;

        if(typeof children === 'object') {
            for (let val of children) {
                element.append(val) ;
            }
        }
        else
            element.innerText = children ;

        for (let key in styles) {
            element.style[key] = styles[key] ;//JS ke variable ko bracket laga ke hi access karna padega . lagake nhi kar sakte
        }
        return element ;
    }
}


const header1 = React.createElement('h1',{background: "blue" , color:"white" , fontSize:"30px"},"Hello Coder Army") ;
const header2 = React.createElement('h2',{background: "black" , color:"white" , fontSize:"25px"},"Kaise ho aap sab log") ;

const root = document.getElementById('root') ;
ReactDOM.render(header1,root) ;
ReactDOM.render(header2,root) ;

//Here React is Object and ReactDOMis also a object

//Creating ul
const li1 = React.createElement('li',{},"HTML") ;
const li2 = React.createElement('li',{},"CSS") ;
const li3 = React.createElement('li',{},"JS") ;

const UL = React.createElement('ul',{background: "blue" , color:"white" , fontSize:"30px"},[li1,li2,li3]) ;
ReactDOM.render(UL,root) ;

//React is also an obbject , it is written in JS , its typeof is object