import {BrowserRouter, Routes, Route} from 'react-router-dom';
import adminForm from './Admin/AdminForm';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/admin" Component={adminForm}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
