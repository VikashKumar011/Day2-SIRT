import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gradient-to-br from-white via-green-50 to-green-200 dark:from-gray-900 dark:to-gray-800">
        <Navbar dark={dark} setDark={setDark} />
        <Home />
      </div>
    </div>
  );
}

export default App;