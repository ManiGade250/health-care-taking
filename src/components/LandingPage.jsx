import { useState } from 'react';
import doctors from '../data/doctors';
import DoctorCard from './DoctorCard';
import './landingpage.css';

const LandingPage = () => {
  const [searchInput, setSearch] = useState('');

  const styles = {
    page: { padding: '20px', textAlign: 'center' },
    list: {
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '20px',
    },
  };

  const onUser = (e) => {
    setSearch(e.target.value);
  };

  // 🔍 Filter doctors by name only
  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <h1>Our Doctors</h1>
      <input
        type="search"
        placeholder="Search by name..."
        onChange={onUser}
        value={searchInput}
      />
      <div style={styles.list}>
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))
        ) : (
          <p>No doctors found.</p>
        )}
      </div>
    </div>
  );
};

export default LandingPage;

