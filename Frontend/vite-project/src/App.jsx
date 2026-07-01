import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Authentication from './pages/Authentication.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import VideoMeet from './pages/VideoMeet.jsx';
import HomeComponent from './pages/home.jsx';
import History from './pages/history.jsx';

function App() {
  
  return (
   <div className='App'>

    <Router>
    
    <AuthProvider>

      <Routes>

        <Route path='/' element={<Landing />}></Route>

        <Route path='/auth' element={<Authentication />}></Route>

        <Route path='/home' element={<HomeComponent />}></Route>

        <Route path='/:url' element={<VideoMeet />}></Route>

        <Route path='/history' element={<History />}></Route>
      </Routes>
    </AuthProvider>

    </Router>

   </div>
  );
}

export default App;
