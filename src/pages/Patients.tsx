// Patients Page
import React, { useState } from 'react';

interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  lastVisit: string;
}

const Patients: React.FC = () => {
  const [patients] = useState<Patient[]>([
    { id: '1', name: 'John Doe', age: 45, condition: 'Diabetes Type 2', lastVisit: '2024-01-15' },
    { id: '2', name: 'Jane Smith', age: 32, condition: 'Hypertension', lastVisit: '2024-01-14' },
  ]);

  return (
    <div className="patients">
      <h2>Patients</h2>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Condition</th>
              <th>Last Visit</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.condition}</td>
                <td>{patient.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Patients;
