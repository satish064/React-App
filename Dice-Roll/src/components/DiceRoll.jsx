import { useState } from "react";

export default function DiceRoll({randomNumber , rollDice}) {

  return (
    <div onClick={rollDice} className="flex flex-col items-center">
      <img
        src={`/images/dice/dice_${randomNumber}.png`}
        alt={`dice-${randomNumber}`}
      />
      <p className="text-2xl font-medium">Click on dice to roll</p>
    </div>
  );
}
