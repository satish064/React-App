import { useEffect, useState } from "react";
import DiceRoll from "./DiceRoll";
import Score from "./Score";
import ScoreNumber from "./ScoreNumber";

export default function GamePlay() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [randomNumber, setRandomNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [error, setError] = useState(false);

  const rollDice = () => {
    if (selectedIndex == null) {
      setError(true)
      return
    };


    if (selectedIndex + 1 === randomNumber) {
      setScore((prevState) => prevState + randomNumber);
    } else {
      setScore((prevState) => prevState - 2);
      setSelectedIndex(null)
    }

    const randomNumberHandler = (min, max) => {
      return Math.ceil(Math.random() * (max - min) + min);
    };

    setRandomNumber(randomNumberHandler(1, 6));
  };

  return (
    <>
      <header className="max-w-6xl" style={{ margin: "0 auto" }}>
        <div className="flex justify-between items-center">
          <Score score={score} />
          <ScoreNumber
          setError={setError}
            error={error}
            selectedIndex={selectedIndex}
            setSelectedIndex={setSelectedIndex}
          />
        </div>
        <DiceRoll
          rollDice={rollDice}
          randomNumber={randomNumber}
          setRandomNumber={setRandomNumber}
        />
      </header>
    </>
  );
}
