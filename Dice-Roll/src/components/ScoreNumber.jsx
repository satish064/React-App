export default function ScoreNumber({selectedIndex,setSelectedIndex,error,setError}) {
  const arrayNumber = [1, 2, 3, 4, 5, 6];

  return (
    <div >
      {error && <p className="flex justify-end font-medium text-xl text-red-600">You have not selected any number</p>}
      <div className="flex gap-[18px]">
        {arrayNumber.map((value, idx) => {
          return (
              <p
                key={idx}
                onClick={() => {setSelectedIndex(idx),setError(false)}}
                className={`h-[72px] w-[72px] flex justify-center items-center border-1 border-black font-bold text-2xl ${selectedIndex === idx ? 'bg-black text-white' : ''}`}
              >
                {value}
              </p>
          );
        })}
      </div>
      <p
        className="text-2xl font-bold justify-self-end"
        style={{ marginTop: "15px" }}
      >
        Select Number
      </p>
    </div>
  );
}
