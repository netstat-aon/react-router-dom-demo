import { useParams } from "react-router-dom"
// this custom hook given by the react-router-dom , is usefull to attain any dynamic parameters used in the URL
export default function Profile(){
    const {id} = useParams()
   
    return (<>
        Profile {id}
    </>)
}
