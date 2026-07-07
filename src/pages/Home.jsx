import {
    GraduationCap,
    Users,
    ShieldCheck,
    ArrowRight
} from "lucide-react";


import {
    motion
} from "framer-motion";


import {
    useNavigate
} from "react-router-dom";


import logo from "../assets/logo-uniska.jpg";
import gedung from "../assets/gedung-uniska.jpg";


import DemoAccount from "../components/DemoAccount";



export default function Home(){


const navigate = useNavigate();



const features=[

{
icon:<GraduationCap size={30}/>,
title:"Mahasiswa",
desc:"KRS • KHS • Jadwal • UKT"
},


{
icon:<Users size={30}/>,
title:"Dosen",
desc:"Kelas • Nilai • Evaluasi"
},


{
icon:<ShieldCheck size={30}/>,
title:"Administrator",
desc:"Data Akademik"
}


];





return(


<div

className="
h-[100dvh]
overflow-hidden
relative
text-white
"


>




{/* BACKGROUND */}



<img

src={gedung}

className="
absolute
inset-0
w-full
h-full
object-cover
scale-110
blur-[3px]
"

/>




<div

className="
absolute
inset-0
bg-gradient-to-br
from-blue-950/95
via-blue-900/85
to-blue-500/80
"

/>





{/* LIGHT EFFECT */}


<div

className="
absolute
w-[500px]
h-[500px]
bg-blue-400/30
rounded-full
blur-3xl
top-[-200px]
right-[-150px]
"

/>



<div

className="
absolute
w-[400px]
h-[400px]
bg-white/10
rounded-full
blur-3xl
bottom-[-200px]
left-[-100px]
"

/>









<div

className="
relative
z-10
h-full
flex
flex-col
justify-center
items-center
px-6
"


>





{/* LOGO */}



<motion.div


initial={{
opacity:0,
scale:.5
}}


animate={{
opacity:1,
scale:1
}}


className="
relative
"


>



<div

className="
absolute
inset-0
bg-white/40
blur-xl
rounded-full
"


/>



<img

src={logo}

className="
relative
w-24
h-24
object-contain
rounded-3xl
bg-white
p-3
shadow-2xl
"


/>


</motion.div>









{/* TITLE */}



<motion.h1


initial={{
opacity:0,
y:-30
}}


animate={{
opacity:1,
y:0
}}



className="
text-6xl
font-extrabold
tracking-wide
mt-6
"


>

SIA UNISKA

</motion.h1>






<p className="
text-xl
font-medium
text-blue-100
mt-3
">

Sistem Informasi Akademik

</p>




<p className="
text-blue-200
mt-1
">

Universitas Islam Kalimantan

</p>









{/* BUTTON */}



<motion.button


whileHover={{
scale:1.05
}}


whileTap={{
scale:.95
}}



onClick={()=>navigate("/login")}



className="
mt-7
group
flex
items-center
gap-3
bg-white
text-blue-700
px-10
py-4
rounded-2xl
font-bold
shadow-2xl
"


>


Masuk Sistem


<ArrowRight

size={20}

className="
group-hover:translate-x-1
transition
"

/>



</motion.button>









{/* FEATURES */}



<div

className="
grid
grid-cols-3
gap-5
mt-10
max-w-4xl
w-full
"


>



{

features.map((item,index)=>(


<motion.div


key={index}


initial={{
opacity:0,
y:40
}}


animate={{
opacity:1,
y:0
}}



transition={{
delay:index*0.2
}}




whileHover={{
y:-8,
scale:1.03
}}



className="
bg-white/15
backdrop-blur-xl
border
border-white/20
rounded-2xl
p-5
text-center
shadow-xl
"


>


<div className="
flex
justify-center
text-blue-100
mb-3
">

{item.icon}

</div>




<h3 className="
font-bold
text-lg
">

{item.title}

</h3>




<p className="
text-xs
text-blue-100
mt-2
">

{item.desc}

</p>



</motion.div>


))


}



</div>









{/* DEMO */}



<div

className="
mt-5
scale-[0.8]
origin-top
"


>

<DemoAccount/>

</div>







<footer

className="
absolute
bottom-5
text-xs
text-blue-200
"

>

© 2026 Sistem Informasi Akademik UNISKA

</footer>





</div>





</div>


)

}