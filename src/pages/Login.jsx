import {useState} from "react";
import {users} from "../data/dummyData";
import {useNavigate} from "react-router-dom";
import {motion} from "framer-motion";

import logo from "../assets/logo-uniska.jpg";


export default function Login(){


const [username,setUsername]=useState("");
const [password,setPassword]=useState("");

const navigate=useNavigate();



function login(){


const user = users.find(

(item)=>
item.username===username &&
item.password===password

);



if(user){


localStorage.setItem(
"user",
JSON.stringify(user)
);



if(user.role==="mahasiswa")
navigate("/mahasiswa");


if(user.role==="dosen")
navigate("/dosen");


if(user.role==="admin")
navigate("/admin");



}else{


alert("Username atau password salah");


}


}



return(


<div

className="
min-h-screen
relative
flex
items-center
justify-center
overflow-hidden
bg-gradient-to-br
from-blue-950
via-blue-800
to-blue-500
"

>


{/* background blur */}

<div

className="
absolute
w-[500px]
h-[500px]
bg-blue-400
rounded-full
blur-3xl
opacity-30
top-0
left-0
"

/>


<div

className="
absolute
w-[400px]
h-[400px]
bg-white
rounded-full
blur-3xl
opacity-10
bottom-0
right-0
"

/>





<motion.div

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.5
}}



className="
relative
z-10
w-full
max-w-md
"

>



<div

className="
bg-white/10
backdrop-blur-xl
border
border-white/20
shadow-2xl
rounded-3xl
p-8
text-white
"

>



{/* Logo */}

<div className="text-center mb-8">


<img

src={logo}

className="
w-24
h-24
mx-auto
bg-white
rounded-full
p-3
shadow-lg
"

/>


<h1

className="
text-3xl
font-bold
mt-5
"

>

SIA UNISKA

</h1>


<p

className="
text-blue-100
text-sm
mt-2
"

>

Sistem Informasi Akademik

</p>


</div>





{/* Form */}



<label className="text-sm">

Username

</label>


<input

className="
w-full
mt-2
mb-5
p-3
rounded-xl
bg-white/20
border
border-white/30
placeholder-white/60
outline-none
focus:ring-2
focus:ring-white
"

placeholder="Masukkan username"

onChange={(e)=>
setUsername(e.target.value)
}

/>





<label className="text-sm">

Password

</label>


<input

type="password"

className="
w-full
mt-2
mb-6
p-3
rounded-xl
bg-white/20
border
border-white/30
placeholder-white/60
outline-none
focus:ring-2
focus:ring-white
"

placeholder="Masukkan password"

onChange={(e)=>
setPassword(e.target.value)
}

/>




<button

onClick={login}

className="
w-full
bg-white
text-blue-800
font-bold
py-3
rounded-xl
hover:scale-105
transition
shadow-lg
"

>

Masuk Sistem

</button>




{/* Demo */}

<div

className="
mt-6
bg-black/20
rounded-xl
p-4
text-sm
"

>


<p className="font-bold mb-2">

🔐 Akun Demo

</p>


<p>
Mahasiswa:
2310010212 / mahasiswa
</p>


<p>
Dosen:
dosen01 / dosen
</p>


<p>
Admin:
admin / admin
</p>



</div>



</div>





<p

className="
text-center
text-blue-200
text-sm
mt-6
"

>

© 2026 Sistem Informasi Akademik UNISKA

</p>




</motion.div>


</div>


)

}