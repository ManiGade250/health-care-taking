import React from 'react';
import { Link } from 'react-router-dom';
import './doctorcard.css'

const DoctorCard = ({ doctor }) => {
  return (
    <div className="card">
      <img src={doctor.image} alt={doctor.name} className="card-img" />
      <h2>{doctor.name}</h2>
      <p>{doctor.specialization}</p>
      <p>
        Status:{" "}
        <span className={doctor.available ? 'green' : 'red'}>
          {doctor.available ? 'Available' : 'Unavailable'}
        </span>
      </p>
      <Link to={`/doctor/${doctor.id}`}>
        <button className="card-btn">View Profile</button>
      </Link>
    </div>
  );
};

export default DoctorCard;
