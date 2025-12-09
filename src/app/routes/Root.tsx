import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import App from '../../App';
import { Home } from '../../pages/home/Home';
import { Login } from '../../pages/login/Login';
import { Register } from '../../pages/register/Register';
import { UserProfile } from '../../pages/userProfilePage/UserProfile';
import { ProtectedRoute } from './ProtectedRoute';

export function Root() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />

          <Route path='/profile' element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>}
          />
        </Route>
      </Routes>
    </Router>
  )
};