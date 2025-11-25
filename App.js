import React, { useState } from 'react'
import ResultatList from './S8/TP/Resultat'
import ChercheBar from './S8/TP/Cherchebar'
const list = [
  {"id": "1",  "name": "الفاتحة",  "type": "meccan",  "total_verses": 7},
  {"id": "2",  "name": "البقرة",   "type": "medinan", "total_verses": 286},
  {"id": "3",  "name": "آل عمران", "type": "medinan", "total_verses": 200},
  {"id": "4",  "name": "النساء",   "type": "medinan", "total_verses": 176},
  {"id": "5",  "name": "المائدة",  "type": "medinan", "total_verses": 120},
  {"id": "6",  "name": "الأنعام",  "type": "meccan",  "total_verses": 165},
  {"id": "7",  "name": "الأعراف",  "type": "meccan",  "total_verses": 206},
  {"id": "8",  "name": "الأنفال",  "type": "medinan", "total_verses": 75},
  {"id": "9",  "name": "التوبة",   "type": "medinan", "total_verses": 129},
  {"id": "10", "name": "يونس",     "type": "meccan",  "total_verses": 109},
  {"id": "11", "name": "هود",      "type": "meccan",  "total_verses": 123},
  {"id": "12", "name": "يوسف",     "type": "meccan",  "total_verses": 111}
]

export default function App() {
const [resultas,setResultas]=useState([])
const [min,setMin] = useState(0)
const [max,setMax] = useState(0)
function onChercheSubmitApp(min,max){
setMin(min)
setMax(max)
setResultas(
  list.filter(item =>
    item.total_verses >= min && item.total_verses <= max
  )
)
}
return (
<div className='App'>
<h1>Composant App</h1>
<ChercheBar onChercheSubmit={onChercheSubmitApp}/>
<div>
</div>
<ResultatList resultats={resultas}/>
</div>
);
}