import {
    Home,
    BookOpen,
    GraduationCap,
    FileText,
    Calendar,
    Users,
    CreditCard,
    ClipboardCheck,
    LogOut
} from "lucide-react";


import {
    useNavigate
} from "react-router-dom";


import {
    motion
} from "framer-motion";


import logoUniska from "../assets/logo-uniska.jpg";



export default function Sidebar(){


const navigate = useNavigate();



const user =
JSON.parse(localStorage.getItem("user"));





function logout(){

localStorage.clear();

navigate("/");

}






return(


<motion.aside


initial={{
x:-50
}}


animate={{
x:0
}}



className="
fixed
left-0
top-0
h-screen
w-72
bg-gradient-to-b
from-blue-900
to-blue-600
text-white
shadow-xl
flex
flex-col
z-50
"


>





{/* HEADER LOGO */}


<div className="
p-6
border-b
border-white/20
">


<div className="
flex
items-center
gap-4
">


<img

src={logoUniska}

alt="Logo UNISKA"

className="
w-14
h-14
rounded-xl
object-contain
bg-white
p-2
shadow-md
"

/>



<div>


<h1 className="
text-xl
font-bold
">

SIA UNISKA

</h1>



<p className="
text-blue-200
text-xs
mt-1
">

Universitas Islam Kalimantan

</p>


</div>



</div>



</div>









{/* MENU */}


<div className="
flex-1
px-4
py-6
space-y-2
overflow-y-auto
">






<Menu

icon={<Home size={20}/>}

text="Dashboard"

onClick={()=>navigate(`/${user.role}`)}

/>









{/* MAHASISWA */}



{
user.role==="mahasiswa" &&

<>


<Menu

icon={<BookOpen size={20}/>}

text="KRS"

onClick={()=>navigate("/mahasiswa/krs")}

/>





<Menu

icon={<Calendar size={20}/>}

text="Jadwal"

onClick={()=>navigate("/mahasiswa/jadwal")}

/>





<Menu

icon={<GraduationCap size={20}/>}

text="KHS"

onClick={()=>navigate("/mahasiswa/khs")}

/>





<Menu

icon={<FileText size={20}/>}

text="Surat Akademik"

onClick={()=>navigate("/mahasiswa/surat")}

/>





<Menu

icon={<CreditCard size={20}/>}

text="UKT / SPP"

onClick={()=>navigate("/mahasiswa/ukt")}

/>





<Menu

icon={<ClipboardCheck size={20}/>}

text="Evaluasi Dosen"

onClick={()=>navigate("/mahasiswa/evaluasi")}

/>


</>


}









{/* DOSEN */}



{
user.role==="dosen" &&

<>


<Menu

icon={<GraduationCap size={20}/>}

text="Input Nilai"

onClick={()=>navigate("/dosen/nilai")}

/>





<Menu

icon={<Calendar size={20}/>}

text="Jadwal Mengajar"

onClick={()=>navigate("/dosen/jadwal")}

/>





<Menu

icon={<Users size={20}/>}

text="Mahasiswa"

onClick={()=>navigate("/dosen/mahasiswa")}

/>





<Menu

icon={<BookOpen size={20}/>}

text="Rekap Nilai"

onClick={()=>navigate("/dosen/rekap")}

/>


</>


}









{/* ADMIN */}



{
user.role==="admin" &&

<>


<Menu

icon={<Users size={20}/>}

text="Mahasiswa"

onClick={()=>navigate("/admin/mahasiswa")}

/>





<Menu

icon={<GraduationCap size={20}/>}

text="Dosen"

onClick={()=>navigate("/admin/dosen")}

/>





<Menu

icon={<BookOpen size={20}/>}

text="Mata Kuliah"

onClick={()=>navigate("/admin/matakuliah")}

/>


</>


}



</div>









{/* USER PROFILE */}



<div className="
p-5
border-t
border-white/20
">


<div className="
mb-4
">


<p className="
text-xs
text-blue-200
">

Login sebagai

</p>



<p className="
font-semibold
truncate
">

{user?.nama}

</p>



<p className="
text-xs
text-blue-200
capitalize
">

{user?.role}

</p>


</div>







<button


onClick={logout}


className="
flex
items-center
gap-3
text-red-200
hover:text-white
transition
"


>


<LogOut size={20}/>


Logout


</button>




</div>





</motion.aside>



)

}







function Menu({
icon,
text,
onClick
}){


return(


<button


onClick={onClick}



className="
flex
items-center
gap-4
w-full
px-4
py-3
rounded-xl
hover:bg-white/20
transition
text-sm
font-medium
"


>


<div>

{icon}

</div>


<span>

{text}

</span>


</button>


)

}