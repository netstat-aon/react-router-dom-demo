import { Link , NavLink, Outlet} from "react-router-dom";
import "./profile_style.css"
// NavLink works exactly the same as Link, it also just navigates the front-end pages, without actually refreshing the entire page
// and requesting all of the resources again (like a default anchor tag).
// the difference between NavLink and Link is that , it can colored, upon hitting its route given on its "to" property


let profiles = [1,2,3,4,5,6]
export default function Profiles(){
    return (<>
    <ul>
        {
            profiles.map((e)=>{
                return <li key={e}> <Link to={`/profile/${e}`}> Go to Profile {e}</Link></li>
            })
        }
    </ul>

    <ul>
        {
            profiles.map((e)=>{
                return <li key={e}> <NavLink to={`/profiles/childprofile/${e}`}  className={ ({isActive})=>{
                    return isActive ? "ActiveClass" : ""
                } }> Go to Profile {e}</NavLink></li>
                // however, its magic can only be seen, if you can view the navlink , even after you navigate to a new page.
            })
        }
    </ul>
    <Outlet></Outlet>
    </>);
}