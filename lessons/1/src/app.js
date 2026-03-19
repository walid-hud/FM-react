const App = ()=>{
  return React.createElement(
    "div",
    {},
    [
      React.createElement("h1" , {} , "Padre gino's"),
    
      React.createElement(Pizza , {name:"Void pizza" , desc:"Void , blackness and silence"})
    ]
  )
}

const Pizza = (props)=>{
  return React.createElement(
    "div" , {},
    [
      React.createElement("h1" , {} , props.name),
      React.createElement("p" ,  {} , props.desc)
    ]
  )
}




const container  = document.querySelector('#root')
const root = ReactDOM.createRoot(container)
root.render(App())

