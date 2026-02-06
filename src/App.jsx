import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Question from './pages/Question';
import Result from './pages/Result';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/question" element={<Question />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}

export default App;
