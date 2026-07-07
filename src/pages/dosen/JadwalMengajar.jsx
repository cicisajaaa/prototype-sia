import {
    CalendarDays,
    Clock,
    MapPin,
    Users,
    BookOpen
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function JadwalMengajar(){



const jadwal=[


{
hari:"Senin",
tanggal:"08 Juli 2026",
jam:"08.00 - 10.30",
matkul:"Pemrograman Web",
kelas:"TI 4A",
ruang:"Lab Komputer 2",
jumlah:35
},


{
hari:"Rabu",
tanggal:"10 Juli 2026",
jam:"10.00 - 12.30",
matkul:"Basis Data",
kelas:"TI 3B",
ruang:"Ruang TI 3",
jumlah:40
},


{
hari:"Jumat",
tanggal:"12 Juli 2026",
jam:"13.00 - 15.30",
matkul:"Manajemen Perangkat Lunak",
kelas:"TI 5A",
ruang:"Ruang TI 1",
jumlah:32
}


];






return(


<div className="w-full">





{/* HEADER */}


<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Jadwal Mengajar

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Daftar jadwal perkuliahan dosen semester aktif

</p>


</div>









{/* STAT */}


<div className="
grid
md:grid-cols-3
gap-6
mb-8
">



<div className="
bg-white
dark:bg-gray-900
shadow-lg
rounded-2xl
p-6
flex
items-center
gap-5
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
shadow-lg
rounded-2xl
p-6
flex
items-center
gap-5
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
shadow-lg
rounded-2xl
p-6
flex
items-center
gap-5
">


<div className="
bg-purple-100
text-purple-700
p-4
rounded-xl
">

<Users/>

</div>


<div>

<p className="
text-gray-500
dark:text-gray-400
">

Total Mahasiswa

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

107

</h2>


</div>


</div>



</div>









{/* LIST */}



<div className="
space-y-6
">



{

jadwal.map((item,index)=>(



<motion.div


key={index}


whileHover={{
y:-5
}}



className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-8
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
text-2xl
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

Kelas {item.kelas}

</p>


</div>





<div className="
bg-blue-100
text-blue-700
px-5
py-2
rounded-xl
font-semibold
">

{item.jam}

</div>



</div>








<div className="
grid
md:grid-cols-4
gap-5
mt-6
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

{item.hari}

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


<Users size={20}/>


<span>

{item.jumlah} Mahasiswa

</span>


</div>







<div className="
flex
items-center
gap-3
">


<Clock size={20}/>


<span>

Semester Aktif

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