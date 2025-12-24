import { useState } from "react";
import IntroNetflix from "./components/IntroNetflix"
import MainContent from "./components/MainContent"

const App = () => {

  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="App">
    {showIntro ? (
      <IntroNetflix onFinish={() => setShowIntro(false)} />
    ) : (
      <MainContent />
    )}
  </div>
  )
}

export default App