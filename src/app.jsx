import React, { useEffect, useState } from 'react'
import MapView from './components/MapView'
import AddLocationForm from './components/AddLocationForm'
import { collection, onSnapshot, addDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from './firebase'

export default function App(){
  const [locations, setLocations] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(()=>{
    const q = collection(db, 'locations')
    const unsub = onSnapshot(q, (snap)=>{
      const docs = []
      snap.forEach(d=>docs.push({ id: d.id, ...d.data() }))
      setLocations(docs)
    })
    return ()=>unsub()
  }, [])

  async function handleAdd(data){
    await addDoc(collection(db, 'locations'), data)
  }

  async function handleDelete(id){
    await deleteDoc(doc(db, 'locations', id))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-bold">EcoComunidad</h1>
        <select
          value={filter}
          onChange={(e)=>setFilter(e.target.value)}
          className="border rounded p-1"
        >
          <option value="all">Todos</option>
          <option value="reciclaje">Reciclaje</option>
          <option value="perro">Comedores</option>
          <option value="biblioteca">Mini bibliotecas</option>
        </select>
      </header>

      <main className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <section>
          <MapView locations={
            locations.filter(l => filter === 'all' ? true : l.type === filter)
          } />
        </section>

        <aside>
          <AddLocationForm onAdd={handleAdd} />

          <div className="mt-4 space-y-2">
            {locations
              .filter(l => filter === 'all' ? true : l.type === filter)
              .map(loc => (
                <div key={loc.id} className="p-2 border rounded flex justify-between">
                  <div>
                    <div className="font-bold">{loc.title}</div>
                    <div className="text-sm">{loc.desc}</div>
                    <div className="text-xs text-gray-500">{loc.type}</div>
                  </div>

                  <button
                    onClick={()=>handleDelete(loc.id)}
                    className="text-red-600 text-sm"
                  >
                    Eliminar
                  </button>
                </div>
            ))}
          </div>
        </aside>
      </main>
    </div>
  )
}
