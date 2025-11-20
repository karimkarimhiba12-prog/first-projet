// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <div>
// //         <a href="https://vite.dev" target="_blank">
// //           <img src={viteLogo} className="logo" alt="Vite logo" />
// //         </a>
// //         <a href="https://react.dev" target="_blank">
// //           <img src={reactLogo} className="logo react" alt="React logo" />
// //         </a>
// //       </div>
// //       <h1>Vite + React</h1>
// //       <div className="card">
// //         <button onClick={() => setCount((count) => count + 1)}>
// //           count is {count}
// //         </button>
// //         <p>
// //           Edit <code>src/App.jsx</code> and save to test HMR
// //         </p>
// //       </div>
      
// //       <p className="read-the-docs">
// //         Click on the Vite and React logos to learn more
// //       </p>
// //     </>
// //   )
// // }

// // export default App




// // import React, { useState } from "react";

// // function Counter() {
// //   const [count, setCount] = useState(0);
// //    const [inputValue, setInputValue] = useState(20);

// //      const incrementInputBy20 = () => {
// //     setInputValue(inputValue + 20);

// //   return (
// //     <div>
// //       <h1>Counter: {count}</h1>
// //       <button onClick={() => setCount(count + 1)}>Click</button>
// //             <h2>Input Counter: {inputValue}</h2>
// //       <input type="number" value={inputValue} readOnly />
// //       <button onClick={incrementInputBy20}>+20</button>
// //     </div>
// //   );
// // }

// // export default Counter;







// import { useState } from "react";

// function Form() {
//   const [nom, setNom] = useState("");
//   const [prenom, setPrenom] = useState("");
//   const [age, setAge] = useState("");
//   const [form, setForm] = useState([]); 

//   const ajouter = (e) => {
//     e.preventDefault();
//     if (nom.trim() !== "" && prenom.trim() !== "" && age.trim() !== "") {
      
//       setForm([...form, { nom, prenom, age }]);

//       setNom("");
//       setPrenom("");
//       setAge("");
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Formulaire</h2>

//       <input
//         type="text"
//         placeholder="Nom"
//         value={nom}
//         onChange={(e) => setNom(e.target.value)}
//       />

//       <input
//         type="text"
//         placeholder="Prénom"
//         value={prenom}
//         onChange={(e) => setPrenom(e.target.value)}
//       />

//       <input
//         type="number"
//         placeholder="Âge"
//         value={age}
//         onChange={(e) => setAge(e.target.value)}
//       />

//       <button onClick={ajouter}>Ajouter</button>

//       <h3>Liste des personnes :</h3>
//       <ul>
//         {form.map((personne, index) => (
//           <li key={index}>
//             {personne.nom} {personne.prenom} — {personne.age} ans
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Form;

import { useState } from 'react';
import Form from './myreact/Etudie.jsx'
function App(){
  <Form/>

}
export default App;


export function Counter(){
  const[count, setcounte]=useState(0);

}
return(
  <div>
    <h1>counter:{counter}</h1>
   <button></button>
  </div>

)


