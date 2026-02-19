import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Create from './pages/Create';
import View from './pages/View';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/view" replace />} />
        <Route path="/view" element={<View />} />
        <Route path="/playground" element={<Create />} />
      </Routes>
    </Router>
  );
}

export default App;