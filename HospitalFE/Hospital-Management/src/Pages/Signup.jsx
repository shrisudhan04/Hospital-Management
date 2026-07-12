import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "/src/App.css";
function Signup(){
  
  const [showPassword,setShowPassword] = useState(false);
  const [username,setUsername]= useState("");
  const [email,setEmail]=useState("");

  const handleSignup=async (e) => {
    e.preventDefault();
    const body={
      username,
      email
    };
    await fetch(`http://localhost:8089/signup-api`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(body)
    })
    .then((res)=>res.json())
    .then((res)=>console.log(res))
    .catch((err)=>console.log(err))
  };

  return(
   <div>
      <div className="flex">        
          <div className="relative bg-[url('/src/assets/Image/Login1.png')] h-screen bg-cover bg-center w-[60%]">
            {/*Dark Overlay*/}
            <div className="absolute inset-0 bg-black/60"></div>
            {/*Text*/}  
            <div className="relative p-10 flex flex-col justify-end bottom-[-50%]">
              
              <div className="font-swiggy-semi text-white text-6xl l-0">Welcome</div>
              <div className="font-swiggy-med text-white text-lg mt-10">Sign in to experience a smarter way to manage your courses, assignments, attendance, academic records, schedules, and university activities through one unified platform.</div>
            </div>
          </div>
          <div className="w-[40%] content flex flex-col justify-center items-center gap-10">
              <div className="flex flex-col justify-center items-center">
                <div className="font-swiggy-bold text-3xl">Signup</div>
              <div className="font-swiggy-med text-gray-500 mt-2">Welcome! please enter your details</div>
              </div>
              <form  onSubmit={handleSignup} action="" className="w-[65%] flex flex-col gap-5">
                <div className="flex flex-col">
                  <div className="font-swiggy-med flex">Username <div className="text-red-800 mt-0.5 ml-0.5">*</div></div>
                  <input 
                  type="text" 
                  placeholder="Enter your username here" 
                  value={username}
                  onChange={(e)=>setUsername(e.target.value)}
                  className="font-swiggy-med border border-gray-200 px-3 py-1 rounded-lg h-10 mt-1 hover:shadow-[0_8px_20px_rgba(170,124,80,0.35)] focus:outline-none 
                              focus:outline-none                              
                              focus:ring-2
                              focus:ring-[#aa7c50]/20"/>
                </div>
                <div className="flex flex-col relative">
                  <div className="font-swiggy-med flex">
                    Password
                    <span className="text-red-800 ml-0.5">*</span>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password here"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="font-swiggy-med border border-gray-200 px-3 py-1 pr-10 rounded-lg h-10 mt-1
                              hover:shadow-[0_8px_20px_rgba(170,124,80,0.35)]
                              focus:outline-none                              
                              focus:ring-2
                              focus:ring-[#aa7c50]/20"
                  />
                  <i  className={`absolute right-3 top-[35px] cursor-pointer text-gray-500 ${
                        showPassword ? "bi bi-eye-slash" : "bi bi-eye"
                      }`}
                      onClick={() => setShowPassword(!showPassword)}
                    ></i>
                <button 
                    type="submit"
                    className="h-10 rounded-lg text-white font-swiggy-med bg-[#aa7c50] w-full cursor-pointer 
                    transition-transform duration-300 
                    hover:scale-103 mt-10">Signup</button>
                    </div>
              <div className="font-swiggy-med text-sm flex gap-2">Already have an account ? 
                <Link
                    to="/login"
                    className="text-[#aa7c50] hover:underline"
                  >
                    Login
                  </Link>
                </div>
              </form>
          </div>
      </div>
   </div>
  )
}

export default Signup;