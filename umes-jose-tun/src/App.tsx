import './index.css';
import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [segundos, setSegundos] = useState(5);
  const [rojo, setRojo] = useState("bg-red-800");
  const [amarillo, setAmarillo] = useState("bg-yellow-100");
  const [verde, setVerde] = useState("bg-green-100");

  useEffect(() => {
    if (segundos === 0) {
      switch (true) {
        case rojo === "bg-red-800":
          setRojo("bg-red-100");
          setVerde("bg-green-500");
          setSegundos(5);
          break;

        case verde === "bg-green-500":
          setVerde("bg-green-100");
          setAmarillo("bg-yellow-500");
          setSegundos(5);
          break;


        case amarillo === "bg-yellow-500":
          setAmarillo("bg-yellow-100");
          setRojo("bg-red-500");
          setSegundos(5);
          break;
        
        default:
          setRojo("bg-red-800");
          setAmarillo("bg-yellow-100");
          setVerde("bg-green-100");
          setSegundos(5);
      }
      return;
    }

    const timer = setInterval(() => {
      setSegundos((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [segundos, rojo, amarillo, verde]);

  return (
    <div className="flex justify-center items-center mt-12 gap-6">
      <div className="w-12 h-36 bg-black p-1">
        <div>{segundos}</div>
        <div className={`w-10 h-10 ${rojo} mx-auto my-1`}></div>
        <div className={`w-10 h-10 ${amarillo} mx-auto my-1`}></div>
        <div className={`w-10 h-10 ${verde} mx-auto my-1`}></div>
      </div>

      <div className="flex flex-col gap-2">
        <button className="btn btn-secondary bg-green-500">5 SEGUNDOS</button>
        <button className="btn btn-secondary bg-green-500">10 SEGUNDOS</button>
      </div>
    </div>
  );
}

export default App;
