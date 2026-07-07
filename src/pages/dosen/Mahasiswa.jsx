import {
    useState
} from "react";


import {
    Users,
    Search,
    GraduationCap,
    School
} from "lucide-react";


import {
    mahasiswa
} from "../../data/dummyData";


import {
    motion
} from "framer-motion";



export default function Mahasiswa(){



const [cari,setCari]=useState("");





const hasil = mahasiswa.filter((item)=>

item.nama
.toLowerCase()
.includes(
cari.toLowerCase()
)

||

item.nim
.includes(cari)

);






return(


<div className="w-full">





{/* HEADER */}


<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Data Mahasiswa

</h1>



<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Daftar mahasiswa yang mengikuti perkuliahan

</p>


</div>









{/* STAT CARD */}



<div className="
grid
md:grid-cols-3
gap-6
mb-8
">





<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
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

{mahasiswa.length}

</h2>


</div>


</div>









<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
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

<GraduationCap/>

</div>



<div>


<p className="
text-gray-500
dark:text-gray-400
">

Program Studi

</p>



<h2 className="
text-xl
font-bold
dark:text-white
">

{mahasiswa[0]?.prodi}

</h2>


</div>


</div>









<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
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

<School/>

</div>



<div>


<p className="
text-gray-500
dark:text-gray-400
">

Semester Aktif

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{mahasiswa[0]?.semester}

</h2>


</div>


</div>






</div>









{/* SEARCH */}



<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-6
mb-8
">


<div className="
flex
items-center
gap-3
border
dark:border-gray-700
rounded-xl
px-4
">


<Search

className="
text-gray-400
"

/>



<input


value={cari}


onChange={(e)=>
setCari(e.target.value)
}



placeholder="Cari nama atau NIM mahasiswa..."


className="
w-full
p-3
outline-none
dark:bg-gray-900
dark:text-white
"


/>



</div>



</div>









{/* TABLE */}



<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
overflow-hidden
">


<table className="
w-full
">


<thead className="
bg-gray-100
dark:bg-gray-800
">


<tr className="
dark:text-white
">


<th className="p-4">
NIM
</th>


<th>
Nama
</th>


<th>
Prodi
</th>


<th>
Semester
</th>


<th>
Kelas
</th>


</tr>


</thead>







<tbody>


{


hasil.map((item,index)=>(



<motion.tr


key={index}


whileHover={{
scale:1.01
}}


className="
border-t
dark:border-gray-700
"


>



<td className="
p-4
dark:text-white
">

{item.nim}

</td>





<td className="
font-semibold
dark:text-white
">

{item.nama}

</td>





<td className="
dark:text-gray-300
">

{item.prodi}

</td>





<td className="
text-center
dark:text-gray-300
">

{item.semester}

</td>





<td className="
text-center
dark:text-gray-300
">

{item.kelas}

</td>



</motion.tr>


))


}



</tbody>


</table>



</div>








</div>


)

}