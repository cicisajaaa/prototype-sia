import {
    CalendarDays,
    Clock,
    MapPin,
    BookOpen
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function Jadwal(){



const jadwal=[


{
hari:"Senin",
tanggal:"08 Juli 2026",
matkul:"Pemrograman Web",
jam:"08.00 - 10.30",
ruang:"Lab Komputer 2",
dosen:"Dr. Muhammad Bayu"
},


{
hari:"Rabu",
tanggal:"10 Juli 2026",
matkul:"Basis Data",
jam:"10.00 - 12.30",
ruang:"Ruang TI 3",
dosen:"Dr. Ahmad"
},


{
hari:"Jumat",
tanggal:"12 Juli 2026",
matkul:"Manajemen Perangkat Lunak",
jam:"13.00 - 15.30",
ruang:"Ruang TI 1",
dosen:"M. Rizki"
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

Jadwal Kuliah

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Jadwal perkuliahan semester aktif

</p>


</div>





{/* SUMMARY */}


<div className="
grid
md:grid-cols-3
gap-5
mb-8
">


<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
p-6
flex
items-center
gap-4
">


<div className="
bg-blue-100
text-blue-700
p-4
rounded-xl
">


<CalendarDays/>

</div>



<div>

<p className="
text-gray-500
dark:text-gray-400
">

Total Jadwal

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{jadwal.length}

</h2>


</div>



</div>






<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
p-6
flex
items-center
gap-4
">


<div className="
bg-green-100
text-green-700
p-4
rounded-xl
">


<BookOpen/>

</div>


<div>

<p className="
text-gray-500
dark:text-gray-400
">

Mata Kuliah

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

3

</h2>


</div>


</div>







<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
p-6
flex
items-center
gap-4
">


<div className="
bg-purple-100
text-purple-700
p-4
rounded-xl
">


<Clock/>

</div>



<div>

<p className="
text-gray-500
dark:text-gray-400
">

Semester

</p>


<h2 className="
text-xl
font-bold
dark:text-white
">

Ganjil 2026

</h2>


</div>


</div>



</div>









{/* LIST JADWAL */}



<div className="
space-y-5
">



{

jadwal.map((item,index)=>(



<motion.div

key={index}

whileHover={{
scale:1.02
}}


className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
p-6
border-l-4
border-blue-700
"


>



<div className="
flex
justify-between
items-start
"


>


<div>


<h2 className="
text-xl
font-bold
dark:text-white
">

{item.matkul}

</h2>



<p className="
text-blue-700
font-semibold
mt-1
">

{item.hari}

</p>


</div>




<div className="
bg-blue-100
text-blue-700
px-4
py-2
rounded-xl
font-semibold
">


{item.jam}


</div>



</div>






<div className="
grid
md:grid-cols-3
gap-4
mt-5
text-gray-600
dark:text-gray-300
">



<div className="
flex
items-center
gap-3
">


<CalendarDays size={20}/>


<span>

{item.tanggal}

</span>


</div>





<div className="
flex
items-center
gap-3
">


<MapPin size={20}/>


<span>

{item.ruang}

</span>


</div>





<div className="
flex
items-center
gap-3
">


<BookOpen size={20}/>


<span>

{item.dosen}

</span>


</div>



</div>




</motion.div>



))


}



</div>






</div>


)

}