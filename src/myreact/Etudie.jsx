  import { useState } from "react";
function Form (){
const [nom, setNom]= useState("");
const [prenom, setPrenom,]= useState("");
const [age, setAge]= useState("");
const[From, setFrom]=useState([]);

function Ajouter(e){
    e.preventDefault()
    if (nom.trim() !== "" && prenom.trim() !== "" && age.trim() !== "") 
    {setFrom([...From({nom, prenom ,age})]);
 setnom(""); setprenom("");setAge("") ;}
}



return(
    <div>
        <input type="text" id="nom" value={Nom} on change ={(e) => setNom(e.target.value)}>Nom</input>
        <input type="text" id="prenom"value={prenom} on change ={(e)=> setPrenom(e.target.value)}> prenom</input>
         <input type="text" id="nom"value={age} on onChange={(e)=>setAge(e.target.value)}>Age</input>
         <button  onclick={Ajouter}> Add</button>

    </div>

)


}

export default Form;