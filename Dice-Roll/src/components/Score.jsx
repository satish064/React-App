export default function Score({score}) {
  return (
    <div className="inline-flex flex-col items-center">
        <h2 className="text-[100px] font-medium">{score}</h2>
        <p className="text-2xl font-medium " style={{marginTop:'-30px'}}>Total Score</p>
    </div>
  )
}
