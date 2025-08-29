import {useRoutes} from 'react-router-dom'
import { Layout } from '../../pages/Layout'
import { Login } from '../../pages/Login'
import { Register } from '../../pages/Register'
import { Profile } from '../../pages/Profile'
import { MyPost } from '../../pages/MyPost'
import { MyError } from '../../pages/MyError'
import { Home } from '../../Home'
import { Useres } from '../../Users'
export const Routers=()=>{
    const router=useRoutes([
        {path:'/',element:<Layout/>,
        children:[
            {path:'',element:<Login/>},
            {path:'register',element:<Register/>},
            {path:'users',element:<Useres/>},
            {path:'profile/:id',element:<Profile/>,
            children:[
        {path:'home',element:<Home/>},
        {path:'mypost',element:<MyPost/>}]
},
]
},
{path:'*',element:<MyError/>}
    ])
    return router
}