import {
    Moon,
    Sun,
    Menu
} from "lucide-react";


import {
    useTheme
} from "../context/ThemeContext";


import Notification from "./Notification";


import {
    useState
} from "react";



export default function Navbar(){


const user =
JSON.parse(localStorage.getItem("user"));



const {
    dark,
    setDark
} = useTheme();



const [mobileOpen,setMobileOpen]=useState(false);





return(


<nav

className="
bg-white
dark:bg-gray-900
dark:text-white
shadow-sm
px-6
py-4
flex
justify-between
items-center
sticky
top-0
z-40
"

>





{/* LEFT */}

<div className="
flex
items-center
gap-5
">


<button

onClick={()=>
setMobileOpen(!mobileOpen)
}

className="
md:hidden
p-2
rounded-lg
hover:bg-gray-100
dark:hover:bg-gray-800
"

>

<Menu size={22}/>

</button>






<div>


<h2 className="
font-bold
text-xl
">

Sistem Informasi Akademik

</h2>



<p className="
text-sm
text-gray-500
dark:text-gray-400
">

Universitas Islam Kalimantan

</p>



</div>


</div>









{/* RIGHT */}



<div className="
flex
items-center
gap-5
">





{/* DARK MODE */}


<button

onClick={()=>
setDark(!dark)
}


className="
p-2
rounded-full
hover:bg-gray-100
dark:hover:bg-gray-800
"

>


{

dark

?

<Sun size={21}/>

:

<Moon size={21}/>

}


</button>









{/* NOTIFICATION */}


<Notification/>









{/* PROFILE */}



<div className="
flex
items-center
gap-3
">


<div

className="
w-11
h-11
rounded-full
bg-blue-700
text-white
flex
items-center
justify-center
font-bold
"

>


{

user?.nama?.charAt(0)

}



</div>






<div className="
hidden
md:block
">


<p className="
font-semibold
">

{user?.nama}

</p>



<p className="
text-sm
text-gray-500
dark:text-gray-400
capitalize
">

{user?.role}

</p>



</div>



</div>






</div>





</nav>


)

}