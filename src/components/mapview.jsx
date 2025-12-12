import React, { useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default function MapView({ locations }) {

  useEffect(()=>{
    const map = L.map('map').setView([13.6929, -89.2182], 13)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
      attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    locations.forEach(loc => {
      L.marker([loc.lat, loc.lng]).addTo(map)
        .bindPopup(`<b>${loc.title}</b><br/>${loc.desc}`)
    })

    return ()=> map.remove()
  }, [locations])

  return (
    <div id="map" style={{height: '60vh', width: '100%'}} className="rounded shadow" />
  )
}
