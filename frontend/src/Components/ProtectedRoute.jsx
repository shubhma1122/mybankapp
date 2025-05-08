import React , {useEffect , useState} from 'react'
import { useLocation , Outlet , Navigate } from "react-router-dom";

function ProtectedRoute({children}) {
    const [isAuthenticated, setIsAuthenticated] = useState(null);
    const { pathname }=useLocation(); 

    const checkingValidCookies=async()=>
    {
        try
        {
            const res=await fetch("http://localhost:8003/cases",
                {
                    method:"GET",
                    credentials: 'include',
                }
            );

            if(!res.ok)
            {
                setIsAuthenticated(false);
            }
            setIsAuthenticated(true);

        }
        catch(err)
        {
            console.log(err);
            setIsAuthenticated(false);
        }
    
    }

    useEffect(()=>
    {   
        checkingValidCookies();
    },[pathname])


  if(isAuthenticated==null)
  {
    return <p>Loading</p>
  }

  if(isAuthenticated==false)
  {
    return <Navigate to="/login" replace />
  }
    
  return (<Outlet />)
}

export default ProtectedRoute;