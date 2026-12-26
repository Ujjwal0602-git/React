const element = React.createElement("h1",{},"Hello Coder Army") ;

//ReactDOM.render(element,document.getElementById('root')) ; //works only till React17 , for its above versions use :
//Here agar 50 cards present h to pahle 50 cards ka data load hoga fir koi operation perform hoga

const root = ReactDOM.createRoot(document.getElementById('root')) ;
//react root container : is ke andar root rakha jayega
//Taaki react control le sake root ke upar
//ab maan lo aapne koi button click kiya or vo 50 cards load kar rhah or aapne beech me hi koi or button daba diya
//tO yeh kehta h ki ab pahle me yeh 50 cards ko display nhi karaunga or pahle yeh jo button click hua h usko respond karo
root.render(element) ;


//Now whats the need to change this render format , because earlier on netflix like apps whenver we click one button and its data was 
//loading or data was rendering or we can say its UI was changing , during that period we cannot click any other button , this degrades user experience
//This happens because Js is a single threaded language
//Ab yaha react control le raha h
//React bhi single threaded hi h

//on zomato website photo CDN se aati h
//we keep the static data on CDN and dynamic data on the main server
//So we put the static data in CDN