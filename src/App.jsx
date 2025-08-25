import { BrowserRouter, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Navbar from './Components/common/Navbar';
import Footer from './Components/common/Footer';
import LogInPage from './Components/Auth/LogInPage';
import Register from './Components/Auth/Register';
import VerifyOtp from './Components/Auth/OtpVerify';
import SetPassword from './Components/Auth/SetPassword';
import Trains from './Components/home/Trains';
import './App.css'
import TrainsList from './Components/public/TrainsList';
import SuperAdminDashboard from './Components/SuperAdmin/SuperAdminDashboard';
import CreateAdmin from './Components/SuperAdmin/CreateAdmin';
import NewTrain from './Components/Admin/NewTrain';
import UserProfile from './Components/public/UserProfile';
import MyTrips from './Components/public/MyTrips';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
      <Navbar />
        <div className='content'>
          <Routes>
            {/** Public routes */}
            <Route exact path='/' element={<Trains />} />
            <Route exact path='/login' element={<LogInPage />} />
            <Route exact path='/register' element={<Register />} />
            <Route exact path='/verifyOtp' element={<VerifyOtp />} />
            <Route exact path='/setPassword' element={<SetPassword />} />
            <Route exact path='/trains' element={<Trains />} />
            <Route exact path='/train-list' element={<TrainsList />} />
            
            {/** Admin/Super Admin routes */}
            <Route exact path='/admin' element={<SuperAdminDashboard />} />
            <Route exact path='/super-admin/profile' element={<UserProfile />} />
            <Route exact path='/super-admin/create-admin' element={<CreateAdmin />} />
            <Route exact path='/super-admin/trains' element={<NewTrain/>} />

            {/** New routes for navbar dropdown - Admin */}
            <Route exact path='/admin/profile' element={<UserProfile />} />
            <Route exact path='/admin/add-train' element={<NewTrain />} />
            <Route exact path='/admin/manage' element={<SuperAdminDashboard />} />

            {/** New routes for navbar dropdown - User */}
            <Route exact path='/profile' element={<UserProfile />} />
            <Route exact path='/my-trips' element={<MyTrips />} />

          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;