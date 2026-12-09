import { useState } from 'react';
import './Signin.css'

function Sign(){


    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    function login (e){
        e.preventDefault()

        if(email === "" || password === ""){
            alert("please enter email & password")
            return;
        }
    }
    return(
        <>
        <div className="login-page">
        <section className="login-form">

            <h2>Sign In</h2>

          <form onSubmit={login}>
              <h3>Email</h3>
            <input type="text" placeholder="email..." />

          <h3>Password</h3>
          <input type="text" value={email} placeholder="password..." onChange={()=> setEmail(e.target.value)}/>

           <button>Sign in</button>

           <p>Forgot your password ? <span>Reset password</span></p>
          </form>

        </section>

        </div>
        
        </>
    )
}
export default Sign;