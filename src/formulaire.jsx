// import React, { useState } from "react";

// function GestionPersonnes() {
//   const [prenom, setPrenom] = useState("");
//   const [nom, setNom] = useState("");
//   const [personnes, setPersonnes] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);



// function ajouterPersonne() {
//    if (prenom.trim() !== "" && nom.trim() !== "") 
//     { setPersonnes([...personnes, { prenom, nom }]);
//     setPrenom(""); setNom(""); }
//    }



//  function supprimerPersonne(index) {
//    const newPersonnes = personnes.filter((_, i) => i !== index);
//     setPersonnes(newPersonnes); 
//   }



//   function editPersonne(index) {
//     const personne = personnes[index];
//     setPrenom(personne.prenom);
//     setNom(personne.nom);
//     setEditIndex(index);
//   }

//   function handleInput(){
//     setitems(items.filter((items)=>item.begins(e.target.value)))
//   }


//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Gestion des Personnes</h2>
//       <div>
//         <input
//           type="text"
//           placeholder="Prénom"
//           value={prenom}
//           onChange={(e) => setPrenom(e.target.value)}
//         /><br />
//         <input
//           type="text"
//           placeholder="Nom"
//           value={nom}
//           onChange={(e) => setNom(e.target.value)}
//         /><br />
        
//         <button onClick={ajouterPersonne}>ajouter</button>
//       </div>
//       <br />

//       <table border="1" cellPadding="5" style={{ marginTop: "20px" }}>
//         <thead>
//           <tr>
//             <th>Prénom</th>
//             <th>Nom</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {personnes.map((p, index) => (
//             <tr key={index}>
//               <td>{p.prenom}</td>
//               <td>{p.nom}</td>
//               <td>
//                 <button onClick={() => supprimerPersonne(index)}>Supprimer</button>
//                 <button onClick={() => editPersonne(index)}>Éditer</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default GestionPersonnes;













import { useRef, useState, useEffect } from "react";
import "./App.css";

function Form() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [note, setNote] = useState("");
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [searchName, setSearchName] = useState(""); 
  const refItems = useRef([]);

  const handleAddOrUpdate = () => {
    if (!name.trim() || !age.trim()) {
    
      alert("Name et Age sont obligatoires !");
      return;
    }

    if (editingId) {
      refItems.current = refItems.current.map((item) =>
        item.id === editingId ? { ...item, name, age, note } : item
      );
      setItems(refItems.current);
      setEditingId(null);
    } else {
      const newItem = {
        id: Date.now(),
        name,
        age,
        note,
      };
      refItems.current.push(newItem);
      setItems([...refItems.current]);
    }

    setName("");
    setAge("");
    setNote("");
  };

  // ------------------ Supprimer ------------------
  const handleDelete = (id) => {
    refItems.current = refItems.current.filter((item) => item.id !== id);
    setItems([...refItems.current]);
  };

  // ------------------ Modifier ------------------
  const handleEdit = (item) => {
    setName(item.name);
    setAge(item.age);
    setNote(item.note);
    setEditingId(item.id);
  };

  // ------------------ Filtrage  ------------------
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchName.toLowerCase())
  );

  function handleSubmit(e){
    
  }

 
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Table</h1>

 
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ margin: "5px", padding: "5px" }}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={{ margin: "5px", padding: "5px" }}
        />
        <input
          type="text"
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{ margin: "5px", padding: "5px" }}
        />

        <button onClick={handleAddOrUpdate} style={{ padding: "6px 15px" }}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

    
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="🔍 Search by name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          style={{ padding: "5px", width: "200px" }}
        />
      </div>

      {/* Table */}
      {filteredItems.length > 0 ? (
        <table border="1" style={{ margin: "0 auto" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Note</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.note}</td>
                <td>
                  <button
                    onClick={() => handleEdit(item)}
                    style={{
                      background: "blue",
                      color: "white",
                      marginRight: "5px",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{ background: "red", color: "white" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No items found</p>
      )}
    </div>
  );
}

export default Form;









