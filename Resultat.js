import React from "react";
export default function ResultatList(props) {
return (
<div className="Child" style={{backgroundColor: 'red'}} >
<h1>composant ResultatList</h1>
{props.resultats.length == 0 ? (
<p>pas de resultats</p>
) : (
<div className="list">
    <ul>
    {props.resultats.map((item) => {
    return <li key={item.id}>{item.name}</li>;
    })}
    </ul>
</div>
)}
</div>
);
}