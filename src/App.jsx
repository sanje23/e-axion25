import React from "react";
import FeaturedGrid from "./components/FeaturedGrid";

function App() {
  return (
    <div className="min-h-screen bg-[#f1f0eb] font-fancy relative overflow-x-hidden">
    <main className="flex flex-col items-center">
        <FeaturedGrid />
    </main>
    </div>
  );
}

export default App;
