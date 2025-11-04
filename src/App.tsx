import React, { useState } from "react";
import Navbar from "./components/navbar/Navbar";
import Sidebar from "./components/sidebar/Sidebar";
import HomePage from "./components/homepage/Homepage";
import CategoryBar from "./components/catagory/CatagoryBar";

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="app">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="app__main">
        <Sidebar isOpen={isSidebarOpen} />
        <div className={`main-content ${isSidebarOpen ? "" : "collapsed"}`}>
          <CategoryBar />
          <HomePage />
        </div>
      </div>
    </div>
  );
};

export default App;
