

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '../src/pages/homepage'
;
import CollectionPage from '../src/pages/collection';
import AnalyticsPage from '../src/pages/anaytics';
 import Transportation from '../src/pages/transporation';
 import Login from '../src/pages/fermer_auth';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
           <Route path="/collection" element={<CollectionPage />} />
           <Route path="/Analytics" element={< AnalyticsPage/>} />
           <Route path="/transportation" element={< Transportation/>} />
          <Route path="/login" element={<Login />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;
