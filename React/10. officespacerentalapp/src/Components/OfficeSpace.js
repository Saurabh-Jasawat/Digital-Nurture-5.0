import React from 'react';

const office = {
  name: 'Cognizant Business Park',
  rent: 75000,
  address: 'Sector 62, Noida, UP',
  image: 'https://via.placeholder.com/400x200?text=Office+Space'
};

const officeList = [
  { id: 1, name: 'Tech Tower', rent: 45000, address: 'Sector 16, Noida' },
  { id: 2, name: 'Business Bay', rent: 68000, address: 'Cyber City, Gurugram' },
  { id: 3, name: 'IT Plaza', rent: 92000, address: 'Whitefield, Bengaluru' },
  { id: 4, name: 'Corporate Hub', rent: 55000, address: 'Hitech City, Hyderabad' }
];

function getRentStyle(rent) {
  return {
    color: rent < 60000 ? 'red' : 'green',
    fontWeight: 'bold'
  };
}

function OfficeSpace() {
  return (
    <div>
      <h1>Office Space Rental</h1>

      <img src={office.image} alt="office space" width="400" height="200" />

      <h2>Featured Office</h2>
      <p>Name: {office.name}</p>
      <p style={getRentStyle(office.rent)}>Rent: Rs. {office.rent}</p>
      <p>Address: {office.address}</p>

      <h2>Available Office Spaces</h2>
      <ul>
        {officeList.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong> - Address: {item.address} -{' '}
            <span style={getRentStyle(item.rent)}>Rent: Rs. {item.rent}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default OfficeSpace;
