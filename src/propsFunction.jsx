function MyApp(props){
    return(
        <div>
            <h1>Props Method</h1>
            <p>Name: {props.name}</p>
            <p>City {props.city}</p>
        </div>
    )
}
function MyApp2(props){
    const {state,country}=props;
    return(
        <div>
            <p>State:{state}</p>
            <p>Country: {country}</p>
        </div>
    )
}
function MyApp3({email}){
    return(
        <div>
            {email}
        </div>
    )
}
function MyApp1(){
    return(
        <div>
            
            <MyApp name={"yuvi"} City={"tpt"}/>
            <MyApp2 state={2} country={"india"} />
            <MyApp3 email={"@gmail.com"}/>
        </div>
    )
}
export default MyApp1