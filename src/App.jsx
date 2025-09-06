import { useState, useEffect } from 'react'
import Card from './components/Card'
import axios from 'axios'

export default function App() {
  const [tarjetas, setTarjetas] = useState([])
  const [popupData, setPopupData] = useState(null)

  useEffect(() => {
    axios
      .get('http://localhost:3001/tarjetas')
      .then((response) => setTarjetas(response.data))
      .catch((error) => console.error('Error al obtener las tarjetas:', error))
  }, [])

  return (
    <div className="relative">
      <div className="max-w-4xl mx-auto py-10">
        <h1 className="text-2xl font-bold mb-6">Galería de Imágenes</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {tarjetas.map((tarjeta) => (
            <Card
              key={tarjeta.id}
              {...tarjeta}
              onClick={() => setPopupData(tarjeta)}
            />
          ))}
        </div>
      </div>

      {popupData && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full relative">
            <h2 className="text-xl font-bold mb-4">{popupData.titulo}</h2>
            <img
              src={popupData.imagen}
              alt={popupData.titulo}
              className="w-full h-auto object-cover mb-4 rounded"
            />
            <p className="text-gray-600">{popupData.descripcion}</p>
            <button
              className="absolute top-2 right-3 text-gray-500 font-bold hover:text-black text-2xl"
              onClick={() => setPopupData(null)}
              aria-label="Cerrar"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
