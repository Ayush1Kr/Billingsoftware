import React, { useState } from 'react'
import { addUser } from '../../service/UserService';
import toast from 'react-hot-toast';

const UserForm = ({setUsers}) => {
  const [loading,setloading] = useState(false);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "ROLE_USER"
  })

  const onchangeHandler =(e)=>{
    const value = e.target.value;
    const name = e.target.name;

    setData((data) =>({...data, [name]: value}));
  }

  const onsubmitHandler = async(e)=>{
    e.preventDefault();
    setloading(true);

    try{
        const response = await addUser(data);
        setUsers((prevUsers) => [...prevUsers, response.data]);
        toast.success("User added");
        setData({
          name: "",
          email:"",
          password:"",
          role: "ROLE_USER"
        })
    } catch(e){
      console.log(e);
      toast.error("Error in adding user");
    } finally{
      setloading(false);
    }
  }

  return (
    <div className="mx-2 mt-2">
        <div className="row">
          <div className="card col-md-8\12 form-container">
            <div className="card-body">
              <form onSubmit={onsubmitHandler}>
                
                <div className="mb-3">
                  <label htmlFor="name" className='form-label'>Name</label>
                  <input type="text" name='name'
                  id='name'
                  className='form-control'
                  placeholder='Jhon Doe'
                  onChange={onchangeHandler}
                  value={data.name}
                  required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className='form-label'>Email</label>
                  <input type="email" name='email'
                  id='email'
                  className='form-control'
                  placeholder='yourname@example.com'
                  onChange={onchangeHandler}
                  value={data.email}
                  required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className='form-label'>Password</label>
                  <input type="password" name='password'
                  id='password'
                  className='form-control'
                  placeholder='************'
                  onChange={onchangeHandler}
                  value={data.password}
                  required
                  />
                </div>

                <button type='submit' className='btn btn-warning w-100'
                disabled={loading}
                >{loading ? "loading" : "Save"}</button>
              </form>
            </div>
          </div>
        </div>
    </div>
  )
}

export default UserForm