import { useState } from 'react';
import { Login } from './components/Login';
import { HomePage } from './components/HomePage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <>
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <HomePage onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
