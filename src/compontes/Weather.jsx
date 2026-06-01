import React,{useState} from 'react'

const Weather =   () => {
  const[city,setcity] =useState("")
  const [weather,setWeather]=useState(null)

const weatherclick= async()=>{
const response =await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=24b29929af2d0dfc4730fd01c7732e3e&units=metric`

)

const data =await response.json()
setWeather(data)
}

  return (
    <div className="bg-blue-800 h-screen w-screen flex justify-center items-center">
         <div className="bg-white h-[400px] w-/[400px/] rounded-2xl shadow-2xl p-6">
         <h1 className="text-center font-bold">Weather-APP</h1>
         <div className="flex justify-center items-center gap-5">
         <input type="text" placeholder="search..." value={city}  onChange={(e)=>setcity(e.target.value)} />
         <button  onClick={weatherclick} className="bg-black text-white w-[100px] h-/[30px] rounded-2xl m-0">Search</button>
         </div>

         <div className="flex justify-center items-center">
            <img src="https://cdn-icons-png.flaticon.com/512/869/869869.png" alt="" className="h-[100px] w-[100px]"  />
         </div>
         <div className="flex justify-center flex-col item-center">
          <h1 className="text-center">
           {weather?.main.temp}°C</h1>
          <h2 className="text-center">{weather?.name}</h2>
         </div>
          </div>
    </div>
  )
}

export default Weather
