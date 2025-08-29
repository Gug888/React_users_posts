import React, { useContext } from "react";
import { MyContext } from "../MyContext";
import { MyTable } from "../style";

export const Useres:React.FC=React.memo(():JSX.Element=>{
    const {users}=useContext(MyContext)
    return(<div>
                <MyTable theme={{main:'#ffff00',jet:'#ff944d'}}>
            <thead>
                <tr>
                    <th style={{letterSpacing:'3px',fontFamily:'cursive',fontSize:'30px'}}>Users</th>

                  

                </tr>
            </thead>
            <tbody>
                {users.map(ele=>{
                    return(<tr key={ele.id}>
                        <td style={{letterSpacing:'1px',fontFamily:'gabriola',fontSize:'23px',fontWeight:'bolder'}}>{ele.name +'  '+ele.surname}</td>
                    </tr>)
                })}
            </tbody>
        </MyTable>
    </div>)
})