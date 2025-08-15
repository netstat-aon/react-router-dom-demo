// this file is the best place to implement the react router.
// one installs react router with the command npm install react-router-dom.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home.tsx'
import Profiles from './Profiles.tsx'
import InvalidPage from './InvalidPage.tsx'
import Page404 from './Page404.tsx'
import Parent from './Parent.tsx'
import Child from './Child.tsx'
// you need to import all of the pages/components which needs to be handled by the reactRouter here.
import Profile from './Profile.tsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// this is the recommended way of creating react router, but there are other ways to do it as well.
// the router is called a  "browser router", cause it uses browsers navigation ie. browsers URL, to track the history of the previously visited components and what to visit next.
// other ways to create routers include - createMemoryRouter , createHashRouter and createStaticRouter, they all serve different purposes.

// legacy ways of creating router like using <BrowserRouter> tag, also work , but it is not recommended.



const router = createBrowserRouter([
{
  path:"/",
  element: <Home/>,
  errorElement: <InvalidPage/> //this element is showcased, if something goes wrong while trying to render the Profile component.
},
{
  path:"/profiles",
  element: <Profiles/>,
  // errorElement:<div> page not found</div>
  errorElement: <InvalidPage/> ,//this element is showcased, if something goes wrong while trying to render the Profile component.
  children:[
    {
      path:"/profiles/childprofile/:id",
      element:<Profile></Profile>,
      errorElement:<InvalidPage/>
    }
  ]
},
{
path:"/profile/:id", // this is how one gives dynamic parameters in the URL.
element: <Profile/>, // we capture this profile id or any other dynamic parameter from the URL using useParams custom hook
errorElement:<InvalidPage/>  
},

{
  path:"*",
  element: <Page404/>,
  errorElement:<InvalidPage/>
},

// parent and child routes , one could make two routes and associate them with two different components and make them appear inside one another.
{
  path:"/parent",
  element:<Parent/>,
  errorElement:<InvalidPage></InvalidPage>,
  children:[
    {
      path:"/parent/child", // although make sure, that the child components route should succeed the parent component's route as well, ex - /parent/child.
      element:<Child></Child>,
      errorElement:<InvalidPage></InvalidPage>
    }
    // but the way , how this child component is rendered inside the parent component is dictated by the outlet component provided by react-router-dom
  ]
}

])



createRoot(document.getElementById('root')!).render(
  // this component by default holds the entry point to our react app , and by replacing this component by the routerProvider Component, we give access to our components to the router.
  // RouterProvider takes the mapping we created inside BrowserRouter and handles them.
  // it is created using ContextApi of React.
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
