import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/login/Login';
import AvatarPage from './pages/Avatar';

function App() {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/avatar" /> : <LoginPage />}
        />
        <Route
          path="/avatar"
          element={isAuthenticated ? <AvatarPage /> : <Navigate to="/login" />}
        />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/avatar" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;