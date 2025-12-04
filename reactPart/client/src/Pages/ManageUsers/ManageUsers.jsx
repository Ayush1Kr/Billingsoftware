import React, { useEffect, useState } from 'react'
import './ManageUsers.css'
import UserForm from '../../component/UserForm/UserForm'
import UserList from '../../component/UserList/UserList'
import toast from 'react-hot-toast'
import { fetchUsers } from '../../service/UserService'

const ManageUsers = () => {

  const [users, setUsers] = useState([]);
  const [loading,setloading] = useState(false);

  useEffect(()=>{

    async function loadUsers() {
      
      try{
        setloading(true);
        const response = await fetchUsers();
        setUsers(response.data);
      }catch(error){
        console.log(error);
        toast.error("unable to fetch users");
      }finally {
        setloading(false);
      }

    }

    loadUsers();

  },[])

  return (
    <div>
        <div className="users-container text-light">
            <div className="left-column">
                <UserForm setUsers={setUsers}/>
            </div>
            <div className="right-column">
                <UserList users= {users}  setUsers = {setUsers}/>
            </div>
        </div>
    </div>
  )
}

export default ManageUsers