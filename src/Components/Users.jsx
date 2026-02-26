import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Users = () => {

    const [data,setdata]=useState([])
    const[loading,setloading]=useState(true)
    const[error,seterror]=useState(false)


    const fetchUsers=async()=>{
   axios.get("https://api.github.com/users")
.then((res) => {
  console.log(res.data);
  setdata(res.data)
  seterror(false)
  setloading(false)
//   seterror(true)
})
.catch((err) => {
  console.log("Error:", err);
  seterror(true)
});
    }
    

useEffect(()=>{
fetchUsers()
},[])

 if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading users</h2>;

  return (
    
          <div>
      <h1 style={{textAlign:"center", color:"pink"}}>Users</h1>
      <div className='users'>
      {data.map((user) => (
    
        <div key={user.id} className='card' >
          <img src={user.avatar_url} width="100%"  />
          <p > {user.login}</p>
        </div>
       
      ))}
      </div>
    </div>

  )
}

export default Users
