import React from 'react';

const players = [
  { name: 'Rohit Sharma', score: 85 },
  { name: 'Virat Kohli', score: 65 },
  { name: 'Shubman Gill', score: 72 },
  { name: 'KL Rahul', score: 45 },
  { name: 'Suryakumar Yadav', score: 90 },
  { name: 'Hardik Pandya', score: 55 },
  { name: 'Ravindra Jadeja', score: 30 },
  { name: 'Jasprit Bumrah', score: 10 },
  { name: 'Mohammed Shami', score: 5 },
  { name: 'Yuzvendra Chahal', score: 8 },
  { name: 'Ishan Kishan', score: 68 }
];

function ListofPlayers() {
  const playerList = players.map((player, index) => (
    <li key={index}>{player.name} - {player.score}</li>
  ));

  const lowScorePlayers = players.filter((player) => player.score < 70);

  return (
    <div>
      <h2>List of Players</h2>
      <ul>{playerList}</ul>

      <h3>Players with score below 70</h3>
      <ul>
        {lowScorePlayers.map((player, index) => (
          <li key={index}>{player.name} - {player.score}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListofPlayers;
