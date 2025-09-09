export default function Button({
  image,
  btnName,
  width = "w-[220px]",
  outline = false,
  onClick
})
 {
  return  outline ?
  (
    <div
      className={`${width} h-[44px] bg-white outline-2 outline-black rounded-md hover:cursor-pointer`}
    >
      <button className="w-full h-full gap-2 flex justify-center items-center" 
      onClick={(e) => onClick && onClick(e)}>
        <img src={image} alt="" />
        <p className="text-black font-semibold">{btnName}</p>
      </button>
    </div>
  ) :
   (
    <div
      className={`${width} h-[44px] bg-black rounded-md hover:cursor-pointer`}
    >
      <button className="w-full h-full gap-2 flex justify-center items-center"
      onClick={(e) => onClick && onClick(e)}>
        <img src={image} alt="" />
        <p className="text-white font-semibold">{btnName}</p>
      </button>
    </div>
  );
}
