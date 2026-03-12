import { createBrowserRouter } from "react-router";
import Root from "../Components/Root";
import Home from "../Components/Home";
import Login from "../Components/Login";
import Register from "../Components/Register";
import Deshboard from "../Components/Deshboard";

export const  router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children:[
            {
                index:true,
                Component: Home
            },
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'register',
                Component: Register, 
            },
            {
                path: 'deshboard',
                element: <Deshboard></Deshboard>
            },
            
        ]
    }

])