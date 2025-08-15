import { Link } from "react-router-dom";
// this is an alternative to <a> tag,
// the difference between this tag and the default <a> tag is that , this tag will create an <a> tag that doesnot refresh the page upon clicking.
// where as the default behaviour of an <a> tag is to refresh pages upon click. which would defeat the purpose of a single page application. 
// a full refresh would also mean , refreshing all of the libraries and images, which would create extra network load aswell.   
export default function InvalidPage(){
    return (
        <>
            <div>
                Error while trying to load the page.
                Contact sales.
            </div>
            <Link to="/">Go Home</Link>
        </>
    );
}