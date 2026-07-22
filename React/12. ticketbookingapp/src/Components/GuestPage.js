import React from 'react';

function GuestPage() {
  const flights = [
    { id: 1, from: 'Delhi', to: 'Mumbai', time: '10:00 AM' },
    { id: 2, from: 'Bengaluru', to: 'Chennai', time: '02:30 PM' },
    { id: 3, from: 'Hyderabad', to: 'Kolkata', time: '06:15 PM' }
  ];

  return (
    <div>
      <h2>Available Flights (Guest View)</h2>
      <ul>
        {flights.map((flight) => (
          <li key={flight.id}>
            {flight.from} to {flight.to} at {flight.time}
          </li>
        ))}
      </ul>
      <p>Please login to book tickets.</p>
    </div>
  );
}

export default GuestPage;
