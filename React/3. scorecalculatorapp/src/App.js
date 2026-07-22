import React from 'react';
import CalculateScore from './Components/CalculateScore';

function App() {
  return (
    <div>
      <CalculateScore
        name="Saurabh Jasawat"
        school="GLA University"
        total={450}
        goal={5}
      />
    </div>
  );
}

export default App;
