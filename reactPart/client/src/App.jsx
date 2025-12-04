import React, { useContext } from 'react'
import Menubar from './component/menubar/Menubar'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Dashboard from './Pages/Dashboard/Dashboard'
import ManageCategory from './Pages/ManageCategory/ManageCategory'
import ManageUsers from './Pages/ManageUsers/ManageUsers'
import ManageItems from './Pages/ManageItems/ManageItems'
import Explore from './Pages/Explore/Explore'
import {Toaster} from 'react-hot-toast'
import Login from './Pages/Login/Login'
import OrderHistory from './Pages/OrderHistory/OrderHistory'
import { AppContext } from './context/AppContext'
import NotFound from './Pages/NotFound/NotFound'

const App = () => {
  const location = useLocation();
  const {auth} = useContext(AppContext);

  const LoginRoute = ({element}) => {
    if(auth.token) {
      return <Navigate to="/dashboard" replace />
    }

    return element;
  }

  const ProtectedRoute = ({element,allowedRoles}) => {
    if(!auth.token){
      return <Navigate to="/login" replace />
    }

    if(allowedRoles && !allowedRoles.includes(auth.role)){
      return <Navigate to="/dashboard" replace/>
    }

    return element;
  }

  return (
    <div>
      {location.pathname !== "/login" && <Menubar/>}
      <Toaster/>
      <Routes>
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/explore' element={<Explore/>} />

        <Route path='/category' element={<ProtectedRoute element={<ManageCategory/>} allowedRoles={['ROLE_ADMIN']}/>} />
        <Route path='/users' element={<ProtectedRoute element={<ManageUsers/>} allowedRoles={['ROLE_ADMIN']}/>} />
        <Route path='/items' element={<ProtectedRoute element={<ManageItems/>} allowedRoles={['ROLE_ADMIN']}/>} />

        <Route path='/login' element = {<LoginRoute element={<Login/>}/>} />
        <Route path='/orders' element= {<OrderHistory/>} />
        <Route path='/' element={<Dashboard/>} />
        <Route path='*' element={<NotFound/>} />

      </Routes>
    </div>
  )
}

export default App