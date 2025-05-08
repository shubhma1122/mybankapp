import React from 'react'
import { useNavigate } from 'react-router-dom';

function LogoutBTN() {

    const navigate=useNavigate();

    const logoutHandler=async()=>
    {
        const res=await fetch(``);
        const resData=await res.json();

        if(res.status==="" && resData.message==="")
        {
            navigate("/login");
        }

    }


  return (
    <button
    onClick={logoutHandler}
    style={{
        fontSize:"14px",
        backgroundColor:"",
        height:"",
        width:"",
        borderRadius:""
    }
}
    >
      Log out
    </button>
  )
}

export default LogoutBTN
