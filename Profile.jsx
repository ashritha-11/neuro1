import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [location, setLocation] = useState({ lat: null, lng: null });

  // Always call hooks first
  useEffect(() => {
    if (!user) return; // inside useEffect is fine
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
    }
  }, [user]);

  if (!user) return <p>Loading user data...</p>; // conditional render is fine here

  const genderIcon =
    user.gender === "male"
      ? "👨"
      : user.gender === "female"
      ? "👩"
      : "🧑";

  return (
    <div className="profile-page">
      <h2>Profile {genderIcon}</h2>
      <div className="avatar-profile">
        <img
          src={user.image || "https://www.w3schools.com/howto/img_avatar.png"}
          alt="Profile"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <div className="info-grid">
        <Info label="Name" value={user.name} />
        <Info label="Email" value={user.email} />
        <Info label="DOB" value={user.dob} />
        <Info label="Phone" value={user.phone} />
        <Info label="Address" value={user.address} />
        <Info label="Gender" value={user.gender} />
        <Info label="Role" value={user.role} />
      </div>

      {location.lat && location.lng && (
        <div className="map-container">
          <iframe
            title="User Location"
            width="100%"
            height="400"
            src={`https://www.google.com/maps?q=${location.lat},${location.lng}&hl=es;z=15&output=embed`}
            style={{ border: 0 }}
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="info-card">
      <strong>{label}:</strong> {value || "-"}
    </div>
  );
}