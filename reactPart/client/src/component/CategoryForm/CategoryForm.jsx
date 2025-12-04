import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets';
import toast from 'react-hot-toast';
import { addCategory } from '../../service/CategoryService';
import { AppContext } from '../../context/AppContext';

const CategoryForm = () => {

  const {setCategories, Categories} = useContext(AppContext);
  const [Loading, setLoading] = useState(false);
  const [Image, setImage] = useState(false);
  const [Data, setData] = useState({
    name: "",
    description: "",
    bgcolor: "#100909ff",
  })

  useEffect(() => {
      console.log(Data);
  },[Data])

  const onChangeHandler =(e) =>{
    const value = e.target.value;
    const name = e.target.name;

    setData((data) => ({...data, [name]: value}))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if(!Image) {
      toast.error("Select image for category");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("category", JSON.stringify(Data));
    formData.append("file", Image);

    try{
        const response = await addCategory(formData);

        if(response.status===201){
          setCategories([...Categories,response.data]);
          toast.success("Category added");
          setData({
            name: "",
            description: "",
            bgcolor: "#2c2c2c"
          })
          setImage(false);
        }

    } catch(error){
      console.log(error);
      toast.error("Error adding category");
    }finally{
      setLoading(false);
    }

  }

  return (
    <div className="mx-2 mt-2">
        <div className="row">
          <div className="card col-md-12 form-container">
            <div className="card-body">
              <form onSubmit={onSubmitHandler}>
                <div className="mb-3">
                  <label htmlFor="image" className='form-label'>
                    <img src={Image ? URL.createObjectURL(Image): assets.upload} alt="" width={48}/>
                  </label>
                  <input type="file" name='image' id='image' 
                  className='form-control'
                  hidden
                  onChange={(e) => setImage(e.target.files[0])}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="name" className='form-label'>Name</label>
                  <input type="text" name='name'
                  id='name'
                  className='form-control'
                  placeholder='Category Name'
                  onChange={onChangeHandler}
                  value={Data.name}
                  required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="description" className='form-label'>Description</label>
                  <textarea rows='5' name='description'
                  id='description'
                  className='form-control'
                  placeholder='Write content here...'
                  onChange={onChangeHandler}
                  value={Data.description}
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label htmlFor="bgcolor" className="form-label">Background color</label>
                  <br />
                  <input type="color" name='bgcolor' id='bgcolor' placeholder='#ffffff'
                  onChange={onChangeHandler}
                  value={Data.bgcolor}
                  
                  />
                </div>
                <button type='submit'
                disabled={Loading}
                className='btn btn-warning w-100'>{Loading ? "Loading...": "Submit"}</button>
              </form>
            </div>
          </div>
        </div>
    </div>
  )
}

export default CategoryForm