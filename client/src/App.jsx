import React, { useState } from 'react';
import axios from 'axios';
import Landing from './pages/Landing';
import ResumeInput from './pages/ResumeInput';
import Results from './pages/Results';
import LoadingUncle from './components/LoadingUncle';

// Configure axios base URL
const API_URL = import.meta.env.PROD 
  ? '/api/roast' 
  : 'http://localhost:3001/api/roast';

function App() {
  const [view, setView] = useState('landing'); 
  const [selectedPersona, setSelectedPersona] = useState('uncle');
  const [roastData, setRoastData] = useState(null);
  const [error, setError] = useState(null);

  const handleStart = () => setView('input');
  
  const handleSubmitResume = async (input) => {
    setView('loading');
    setError(null);
    
    try {
      setSelectedPersona(input.persona);
      const formData = new FormData();
      if (input.type === 'file') {
        formData.append('resumeFile', input.data);
      } else {
        formData.append('resumeText', input.data);
      }
      formData.append('persona', input.persona);

      const response = await axios.post(API_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setRoastData(response.data);
      setView('results');
    } catch (err) {
      console.error("Roast failed:", err);
      const errorMessage = err.response?.data?.error || "Uncle is having high blood pressure. Try again, beta.";
      setError(errorMessage);
      setView('input');
      alert(errorMessage);
    }
  };

  const handleReset = () => {
    setRoastData(null);
    setView('landing');
  };

  return (
    <div className="selection:bg-saffron selection:text-white">
      {view === 'landing' && <Landing onStart={handleStart} />}
      
      {view === 'input' && (
        <ResumeInput onSubmit={handleSubmitResume} />
      )}
      
      {view === 'loading' && <LoadingUncle persona={selectedPersona} />}
      
      {view === 'results' && roastData && (
        <Results roastData={roastData} onReset={handleReset} persona={selectedPersona} />
      )}
    </div>
  );
}

export default App;
