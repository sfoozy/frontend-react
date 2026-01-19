import { HeroUIProvider } from "@heroui/react";

import './App.css'

function App() {
  return (
    <HeroUIProvider>
      <>{/*components*/}</>
      <h1 className="text-blue-500">Hello World!</h1>
    </HeroUIProvider>
  );
}

export default App;
