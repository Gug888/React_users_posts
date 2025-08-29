import React, { useContext } from "react";
import { MyContext } from "../MyContext";
import { MyTable } from "../style";

export const Home: React.FC = React.memo((): JSX.Element => {
    const { post } = useContext(MyContext)
    return (<div>
        <MyTable theme={{ main: '#ff944d', jet: '#ffff00' }}>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>body</th>
                </tr>
            </thead>
            <tbody>
                {post.map(el => {
                    return (<tr key={el.id}>
                        <td>{el.title}</td>
                        <td>{el.body}</td>
                    </tr>)
                })}
            </tbody>
        </MyTable>

    </div>)
})