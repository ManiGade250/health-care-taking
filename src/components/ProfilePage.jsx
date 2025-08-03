import React from 'react';
import { useParams } from 'react-router-dom';
import doctors from '../data/doctors';
import AppointmentForm from './AppointmentForm';
import './profilepage.css'
const ProfilePage = () => {
  const { id } = useParams();
  const doctor = doctors.find(doc => doc.id === parseInt(id));

  const styles = {
    container: { maxWidth: '600px', margin: 'auto', padding: '20px' },
    image: { width: '150px', height: '150px', borderRadius: '50%' },
  };

  if (!doctor) return <p>Doctor not found.</p>;

  return (
    <div style={styles.container}>
      <h2>{doctor.name}</h2>
      <img src={doctor.image} alt={doctor.name} style={styles.image} />
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Description:</strong> {doctor.description}</p>
      <p><strong>Status:</strong> {doctor.available ? 'Available' : 'Unavailable'}</p>
      {doctor.available && <AppointmentForm doctor={doctor} />}
    </div>
  );
};

export default ProfilePage;
