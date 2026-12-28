import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Battle from './components/Battle';
import Game from './components/Game';
import Store from './components/Store';
import { UserProvider, useUser } from './contexts/UserContext';
import { RIVALS, TIERS } from './utils/rivals';

function AppRoutes() {
  const { user } = useUser();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/game" element={user ? <Game user={user} /> : <Navigate to="/login" />} />
      {user &&
        RIVALS.slice(0, user.unlocked).flatMap(({ id }) =>
          TIERS.filter((tier) => tier <= (user.stars[id] ?? 0) + 1).map((tier) => (
            <Route
              key={`${id}${tier}`}
              path={`/battle/${id}/${tier}`}
              element={<Battle key={`${id}${tier}`} user={user} rival={id} tier={tier} />}
            />
          ))
        )}
      <Route path="/store" element={user ? <Store user={user} /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to={user ? '/game' : '/login'} />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <UserProvider>
        <AppRoutes />
      </UserProvider>
    </Router>
  );
}

export default App;
