
import './App.css';
import {Route, BrowserRouter as Router, Routes,Link} from 'react-router-dom';
import LandingPage from './pages/landing';
import Authentication from './pages/authentication';
import {AuthProvider } from './contents/AuthContent';
import VideoMeetcomp from './pages/videomeet';
import HomeComponent from './pages/home';
import History from './pages/history';

function App() {
  return (
    <div className='App'>

    <Router>

      <AuthProvider>
      <Routes>
        <Route path='/' element={<LandingPage />}/>
        <Route path='/auth' element={<Authentication />}/>
         <Route path='/home' element={<HomeComponent />}/>
         <Route path='/history' element={<History />}/>
        <Route path='/:url' element={<VideoMeetcomp  />}/>
      </Routes>
       </AuthProvider>

    </Router>
   
    </div>
  );
}

export default App;
