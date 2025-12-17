import { useState, useEffect } from "react";

export default function DriverDashboard() {
  const [location, setLocation] = useState({ lat: null, lng: null });

  useEffect(() => {
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  return (
    <div className="dashboard">
      <h2>Driver Dashboard</h2>
      <div className="map-container">
        {location.lat && location.lng ? (
          <iframe
            title="Driver Location"
            width="100%"
            height="400"
            src={`https://www.google.com/maps?q=${location.lat},${location.lng}&hl=es;z=15&output=embed`}
            style={{ border:0 }}
            allowFullScreen
          />
        ) : <p>Loading location...</p>}
      </div>
      <div className="cards-grid">
        <Card title="Trips Today" value="5" />
        <Card title="Completed Trips" value="120" />
        <Card title="Pending Tasks" value="2" />
        <Card title="Earnings" value="$450" />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return <div className="dashboard-card"><h3>{title}</h3><p>{value}</p></div>;
}