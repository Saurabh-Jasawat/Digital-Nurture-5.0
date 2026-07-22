import React from 'react';

const team = {
  oddTeamPlayer: 'Virat Kohli',
  evenTeamPlayer: 'Rohit Sharma',
  captain: 'Rohit Sharma'
};

const T20players = ['Suryakumar Yadav', 'Ishan Kishan', 'Hardik Pandya'];
const RanjiTrophyPlayers = ['Sarfaraz Khan', 'Prithvi Shaw', 'Yashasvi Jaiswal'];

const allPlayers = [...T20players, ...RanjiTrophyPlayers];

function IndianPlayers() {
  const { oddTeamPlayer, evenTeamPlayer } = team;

  return (
    <div>
      <h2>Indian Players</h2>
      <p>Odd Team Player: {oddTeamPlayer}</p>
      <p>Even Team Player: {evenTeamPlayer}</p>

      <h3>T20 + Ranji Trophy Players (Merged)</h3>
      <ul>
        {allPlayers.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>
    </div>
  );
}

export default IndianPlayers;
