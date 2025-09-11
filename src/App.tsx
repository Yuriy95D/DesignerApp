import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Profile from "./pages/Profile";
import Design from "./pages/Design";

function App() {
  return (
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/design/new" />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/design/:id" element={<Design />} />
          <Route path="*" element={<Navigate to="/design/new" />} />
        </Routes>
      </Router>
  );
}

export default App;
