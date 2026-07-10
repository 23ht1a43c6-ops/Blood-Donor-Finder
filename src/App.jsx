import "./App.css";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import Footer from "./components/Footer/Footer";

function App() {

  return (

    <div>

      <Navbar />

      <div className="main">

        <Sidebar />

        <div className="content">

          <Home />

          <Login />

          <Register />

        </div>

      </div>

      <Footer />

    </div>

  );

}

export default App;