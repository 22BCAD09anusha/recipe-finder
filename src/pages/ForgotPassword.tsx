
import { useState } from "react";

import {
sendPasswordResetEmail
}

from "firebase/auth";

import {
Link
}

from "react-router-dom";

import {
auth
}

from "../firebase";

function ForgotPassword(){

const[email,setEmail]=
useState("");

const reset=
async()=>{

if(!email){

alert(
"Enter email"
);

return;

}

try{

await sendPasswordResetEmail(
auth,
email
);

alert(
"📩 Reset link sent"
);

}

catch{

alert(
"Unable to send"
);

}

};

return(

<div className="auth-page">

<div className="auth-card">

<div className="auth-title">

🔑

</div>

<h1 className="auth-head">

Forgot Password

</h1>

<p className="auth-sub">

Enter your registered email

</p>

<input

className="auth-input"

placeholder="📧 Email"

value={email}

onChange={(e)=>

setEmail(
e.target.value
)

}

/>

<button

className="auth-btn"

onClick={reset}

>

Send Reset Link ✨

</button>

<div className="auth-link">

<Link to="/login">

Back to Login

</Link>

</div>

</div>

</div>

);

}

export default ForgotPassword;

