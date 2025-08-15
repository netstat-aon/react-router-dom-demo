import { Outlet } from "react-router-dom"
export default function Parent(){
    return (<>
        Parent Component
        <Outlet></Outlet> 
        {
        // this acts as a place holder for any child components for this route.
        // without this the child component cannot be rendered, inside its parent.
        }
    </>)
}