import React from 'react';
import CohortDetails from './Components/CohortDetails';

const cohorts = [
  { name: 'React Batch A', startDate: '01-Jun-2026', endDate: '30-Jun-2026', status: 'ongoing' },
  { name: 'Node Batch B', startDate: '01-Mar-2026', endDate: '30-Apr-2026', status: 'completed' },
  { name: 'Java Batch C', startDate: '15-Jul-2026', endDate: '15-Aug-2026', status: 'ongoing' }
];

function App() {
  return (
    <div>
      <h1>Academy Cohorts Dashboard</h1>
      {cohorts.map((cohort, index) => (
        <CohortDetails
          key={index}
          name={cohort.name}
          startDate={cohort.startDate}
          endDate={cohort.endDate}
          status={cohort.status}
        />
      ))}
    </div>
  );
}

export default App;
