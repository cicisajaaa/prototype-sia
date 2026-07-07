import {
    BookOpen,
    Users,
    CalendarDays,
    Award
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function Dashboard(){



const user =
JSON.parse(localStorage.getItem("user"));





const cards=[


{
judul:"Mata Kuliah",
nilai:"4",
icon:<BookOpen/>,
color:"from-blue-600 to-blue-400"
},


{
judul:"Mahasiswa Aktif",
nilai:"126",
icon:<Users/>,
color:"from-green-600 to-green-400"
},


{
judul:"Jadwal Mengajar",
nilai:"8",
icon:<CalendarDays/>,
color:"from-purple-600 to-purple-400"
},


{
judul:"Nilai Belum Input",
nilai:"2",
icon:<Award/>,
color:"from-orange-600 to-orange-400"
}


];





const jadwal=[


{
hari:"Senin",
jam:"08.00 - 10.30",
matkul:"Pemrograman Web",
kelas:"TI 4A"
},


{
hari:"Rabu",
jam:"10.00 - 12.30",
matkul:"Basis Data",
kelas:"TI 3B"
},


{
hari:"Jumat",
jam:"13.00 - 15.30",
matkul:"Manajemen Perangkat Lunak",
kelas:"TI 5A"
}


];







return(


<div>



{/* HEADER */}


<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Halo, {user?.nama}

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Dashboard Dosen Sistem Informasi Akademik UNISKA

</p>


</div>








{/* CARDS */}



<div className="
grid
md:grid-cols-2
xl:grid-cols-4
gap-6
mb-8
">


{

cards.map((item,index)=>(


<motion.div


key={index}


whileHover={{
y:-8
}}



className={`
bg-gradient-to-br
${item.color}
rounded-2xl
shadow-xl
text-white
p-6
`}


>


<div className="
bg-white/20
p-3
rounded-xl
w-fit
">

{item.icon}

</div>


<p className="
mt-5
text-white/80
">

{item.judul}

</p>


<h2 className="
text-3xl
font-bold
">

{item.nilai}

</h2>


</motion.div>


))


}


</div>









{/* JADWAL */}


<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-8
">


<h2 className="
text-2xl
font-bold
dark:text-white
mb-6
">

Jadwal Mengajar Hari Ini

</h2>






<div className="
space-y-5
">


{

jadwal.map((item,index)=>(


<div

key={index}

className="
border
dark:border-gray-700
rounded-xl
p-5
hover:shadow-md
transition
"


>


<div className="
flex
justify-between
">


<div>


<h3 className="
font-bold
text-lg
dark:text-white
">

{item.matkul}

</h3>


<p className="
text-gray-500
dark:text-gray-400
">

Kelas {item.kelas}

</p>


</div>




<div className="
text-blue-700
font-bold
">

{item.jam}

</div>


</div>





<p className="
mt-3
text-gray-600
dark:text-gray-300
">

📅 {item.hari}

</p>



</div>


))


}



</div>


</div>






</div>


)

}