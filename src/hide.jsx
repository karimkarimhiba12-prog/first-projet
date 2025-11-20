import { useState } from "react";

function App() {
  const [show, setsow] = useState(true); 

  const toggleVisibility = () => {
    if (show){
        setshow(false);
    }else(show)
        setshow(true);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
     
      <button onClick={toggleVisibility}>
        {visible ? "Hide" : "Show"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {visible && <p> Bonjour Hiba !</p>}
      </div>
    </div>
  );
}

export default App;
