import { useState } from "react";
import StartGame from "./components/StartGame";
import GamePlay from "./components/GamePlay";

export default function App() {
  const [gamePlay , isGamePlay] = useState(true)

  function toggle(){
    isGamePlay(prevState=>!prevState)
  }

  return (
    <main>
     {gamePlay ? <GamePlay /> : <StartGame StartGame={toggle} />}
    </main>
  )
}
