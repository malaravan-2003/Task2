import {useState}
from "react";

import {supabase}
from "../utils/supabase";

import {useNavigate}
from "react-router-dom";

function Login(){

const navigate=useNavigate();

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

async function handleSignup(){

const{error}=await supabase.auth.signUp({

email,
password

});

if(error){

alert(error.message);

return;

}

alert("Signup Success");

}

async function handleLogin(){

const{error}=await supabase.auth.signInWithPassword({

email,
password

});

if(error){

alert(error.message);

return;

}

navigate("/dashboard");

}

return(

<div className="h-screen flex justify-center items-center">

<div className="shadow p-8 w-[350px]">

<h1 className="text-2xl font-bold mb-4">

Login

</h1>

<input
className="border w-full p-2 mb-3"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
className="border w-full p-2 mb-3"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={handleLogin}
className="bg-blue-500 text-white w-full p-2 mb-2"
>

Login

</button>

<button
onClick={handleSignup}
className="bg-green-500 text-white w-full p-2"
>

Signup

</button>

</div>

</div>

)

}

export default Login;