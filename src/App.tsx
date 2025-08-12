import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage/Homepage';
import Wizard from './components/Wizard/Wizard';
import Dashboard from './components/Dashboard/Dashboard';
import PlanningHub from './components/PlanningHub/PlanningHub';
import Booking from './components/Booking/Booking';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/wizard" element={<Wizard />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/planning-hub" element={<PlanningHub />} />
      <Route path="/booking" element={<Booking />} />
    </Routes>
  </BrowserRouter>
);
export default App;		
