export default function StartGame({StartGame}) {
  return (
     <div className="flex justify-center mx-auto">
        <img src="/images/dices.png" alt="dices" />
        <div className="flex flex-col justify-center items-end">
            <h1 className="text-[96px] font-bold">DICE GAME</h1>
            <button onClick={StartGame} className="w-[220px] h-[44px] text-center bg-black text-white rounded-md  hover:cursor-pointer hover:bg-white hover:text-black hover:border-1 hover:border-black hover:transitio-all hover:ease-in ">Start Game</button>
        </div>
     </div>
  )
}
