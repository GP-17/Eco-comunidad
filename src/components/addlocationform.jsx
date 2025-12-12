import React, { useState } from 'react'

export default function AddLocationForm({ onAdd }) {
  const [type, setType] = useState('reciclaje')
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')

  function validate(){
    switch(true){
      case !title.trim():
        return { ok:false, msg:'Título requerido' }
      case !desc.trim():
        return { ok:false, msg:'Descripción requerida' }
      default:
        return { ok:true }
    }
  }

  function getCoords(){
    return new Promise((res, rej)=>{
      if(!navigator.geolocation) return rej('Geolocalización no soportada')
      navigator.geolocation.getCurrentPosition(
        pos => res({ lat:pos.coords.latitude, lng:pos.coords.longitude }),
        () => rej("No permitido")
      )
    })
  }

  async function submit(e){
    e.preventDefault()

    const v = validate()
    if(!v.ok) return alert(v.msg)

    let coords = { lat:13.6929, lng:-89.2182 }
    try { coords = await getCoords() } catch {}

    onAdd({ type, title, desc, lat: coords.lat, lng: coords.lng })

    setTitle('')
    setDesc('')
    alert("Ubicación agregada")
  }

  return (
    <form onSubmit={submit} className="p-3 border rounded bg-white shadow">
      <label className="block mb-2">
        Tipo:
        <select value={type} onChange={e=>setType(e.target.value)} className="w-full border rounded p-1 mt-1">
          <option value="reciclaje">Reciclaje</option>
          <option value="perro">Comedero de perros</option>
          <option value="biblioteca">Mini biblioteca</option>
        </select>
      </label>

      <label className="block mb-2">
        Título:
        <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full border rounded p-1 mt-1" />
      </label>

      <label className="block mb-2">
        Descripción:
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} className="w-full border rounded p-1 mt-1" />
      </label>

      <button className="w-full p-2 bg-green-600 text-white rounded">
        Agregar ubicación
      </button>
    </form>
  )
}
