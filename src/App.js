import React from "react"


class App1 extends React.Component{
  render(){
  // const {name,city}=this.props
  return(
    <div>
      <h1>props details</h1>
     <h1>name:{this.props.name}</h1>
     <h1>city:{this.props.city}</h1>
    </div>
  )
}
}
class App2 extends React.Component{
  render(){
  return(
    <div>
      <h1>props info pass</h1>
      <App1 name={"yuvaraj"} city={"tpt"}/>
    </div>
  )
}
}
export default App2