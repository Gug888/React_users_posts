import React from "react";
import { NavLink, useLocation, useNavigate, useParams } from "react-router-dom";

export const Menu: React.FC = React.memo((): JSX.Element => {
    const location = useLocation()
    const params = useParams()
    return (<nav>
        {location.pathname.startsWith('/profile') ?
            <ul>
                <li><NavLink to={'/users'}>Users</NavLink></li>
                <li><NavLink to={`/profile/${params.id}`}>Profile</NavLink></li>
                <li><NavLink to={`/profile/${params.id}/mypost`}>My Post</NavLink></li>
                <li><NavLink to={`/profile/${params.id}/home`}>Home</NavLink></li>
                <li><NavLink to={'/'}>Log Out</NavLink></li>
            </ul>
            :
            <ul>
                <li><NavLink to='/'>Login</NavLink></li>
                <li><NavLink to='/register'>Register</NavLink></li>
            </ul>}

    </nav>)
})