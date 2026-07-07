import {
    Users,
    GraduationCap,
    BookOpen,
    CreditCard,
    Activity
} from "lucide-react";


import {
    motion
} from "framer-motion";


import {
    mahasiswa,
    dataDosen,
    mataKuliah,
    pembayaranUKT
} from "../../data/dummyData";



export default function Dashboard(){



const cards=[


{
judul:"Total Mahasiswa",
nilai:mahasiswa.length,
icon:<Users/>,
warna:"from-blue-600 to-blue-400"
},



{
judul:"Total Dosen",
nilai:dataDosen.length,
icon:<GraduationCap/>,
warna:"from-green-600 to-green-400"
},



{
judul:"Mata Kuliah",
nilai:mataKuliah.length,
icon:<BookOpen/>,
warna:"from-purple-600 to-purple-400"
},



{
judul:"Pembayaran UKT",
nilai:
pembayaranUKT.filter(
(item)=>item.status==="Lunas"
).length,

icon:<CreditCard/>,

warna:"from-orange-600 to-orange-400"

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

Dashboard Administrator

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Monitoring Sistem Informasi Akademik UNISKA

</p>


</div>









{/* CARD */}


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
${item.warna}
rounded-2xl
shadow-xl
p-6
text-white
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
text-4xl
font-bold
">

{item.nilai}

</h2>


</motion.div>


))


}



</div>









{/* AKTIVITAS */}


<div className="
grid
xl:grid-cols-2
gap-6
">






<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-8
">


<div className="
flex
items-center
gap-3
mb-5
">


<Activity className="text-blue-700"/>


<h2 className="
text-xl
font-bold
dark:text-white
">

Aktivitas Sistem

</h2>


</div>





<div className="
space-y-4
">


<p className="
dark:text-gray-300
">

✓ Data mahasiswa terdaftar

</p>


<p className="
dark:text-gray-300
">

✓ Input nilai dosen berjalan

</p>


<p className="
dark:text-gray-300
">

✓ Monitoring pembayaran aktif

</p>


</div>


</div>









<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-8
">


<h2 className="
text-xl
font-bold
dark:text-white
mb-5
">

Ringkasan Akademik

</h2>




<div className="
space-y-5
">


<div>

<p className="
text-gray-500
">

Mahasiswa Aktif

</p>


<h3 className="
text-2xl
font-bold
dark:text-white
">

{mahasiswa.length}

</h3>


</div>





<div>

<p className="
text-gray-500
">

Dosen Aktif

</p>


<h3 className="
text-2xl
font-bold
dark:text-white
">

{dataDosen.length}

</h3>


</div>





<div>

<p className="
text-gray-500
">

Mata Kuliah Tersedia

</p>


<h3 className="
text-2xl
font-bold
dark:text-white
">

{mataKuliah.length}

</h3>


</div>



</div>


</div>







</div>






</div>


)

}