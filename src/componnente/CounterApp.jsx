import { useState } from "react"


const CounterApp = () => {

const [count, setcount] = useState(0);


// const increaseHandler = ()=> setcount(count + 1)
// const decreaseHandler = ()=> {

//     // return (count > 0) ? setcount(count - 1) : null
//     return (count > 0) && setcount (count - 1)
// }

// const resetHandler = () => setcount(0)


  return (
    <div className="mt-6 space-y-5">
        
<h2 className="text-2xl text-center font-bold">Number Counter App</h2>
<p className="text-2xl text-center font-bold">Total : {count}</p>

 <div className="flex justify-center items-center gap-5">

 {/* <button onClick={increaseHandler} className="bg-green-500 text-white font-bold px-3 py-2 rounded-md">Increase</button>  */}
<button onClick={() => setcount(count + 1)} className="bg-green-500 text-white font-bold px-3 py-2 rounded-md">Increase</button>

{/* /* <button onClick={decreaseHandler} className="bg-red-500 text-white font-bold px-3 py-2 rounded-md">Decrease</button> */ }
<button onClick={() => (count > 0 ) && setcount(count - 1) } className="bg-red-500 text-white font-bold px-3 py-2 rounded-md">Decrease</button>

{/* <button onClick={resetHandler} className="bg-gray-500 text-white font-bold px-3 py-2 rounded-md">Reset</button> */}
<button onClick={() => setcount(0)} className="bg-gray-500 text-white font-bold px-3 py-2 rounded-md">Reset</button>

 </div>
        
        
        </div>
  )
}

export default CounterApp