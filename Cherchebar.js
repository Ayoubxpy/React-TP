import React, { use, useState } from "react";

export default function ChercheBar(props) {
    const [min,setMin] = useState(0)
    const [max,setMax] = useState(0)
    function onChercheSubmitBar(e){
        e.preventDefault()
        props.onChercheSubmit(min,max)
    }
    return (
        <div className="Child">
        <form onSubmit={(event)=>onChercheSubmitBar(event)}>
        <h2 >البحث على الصور حسب عدد الايات</h2>
        <div>
            <h3>عدد الايات محصور بين</h3>
        <label>min :</label>
        <input type="number" onChange={(e) => setMin(e.target.value)} />
        <label>max :</label>
        <input type="number" onChange={(e) => setMax(e.target.value)}/>
        </div>
        <button type="submit">chercher</button>
        </form>
        </div>
);
}