import {
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
AreaChart,
Area
} from "recharts";


import {
motion
} from "framer-motion";


import {
CalendarDays,
BookOpen,
CreditCard,
Award,
Clock
} from "lucide-react";



export default function Dashboard(){



const user =
JSON.parse(localStorage.getItem("user"));





const nilaiData=[


{
semester:"1",
ipk:3.2
},

{
semester:"2",
ipk:3.4
},

{
semester:"3",
ipk:3.55
},

{
semester:"4",
ipk:3.75
}


];







const jadwal=[


{
jam:"08.00 - 10.30",
matkul:"Pemrograman Web",
ruang:"Lab Komputer 2"
},


{
jam:"13.00 - 15.30",
matkul:"Basis Data",
ruang:"Ruang TI 3"
}


];







const aktivitas=[

"Pengisian KRS berhasil disimpan",

"Nilai Pemrograman Web telah tersedia",

"Pembayaran UKT berhasil diverifikasi"

];







const cards=[


{
judul:"IP Semester",
nilai:"3.75",
icon:<Award/>,
color:"from-blue-600 to-blue-400"
},



{
judul:"Total SKS",
nilai:"120 / 144",
icon:<BookOpen/>,
color:"from-purple-600 to-purple-400"
},



{
judul:"Kehadiran",
nilai:"95%",
icon:<CalendarDays/>,
color:"from-green-600 to-green-400"
},



{
judul:"UKT",
nilai:"Lunas",
icon:<CreditCard/>,
color:"from-orange-600 to-orange-400"
}


];







return(

<div className="
w-full
pt-4
">






{/* HEADER */}


<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Halo, {user?.nama}

</h1>
<h1 className="
text-4xl
font-bold
dark:text-white
mb-2
"></h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Selamat datang di Sistem Informasi Akademik UNISKA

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
${item.color}
text-white
rounded-2xl
shadow-xl
p-6
`}


>


<div className="
bg-white/20
w-fit
p-3
rounded-xl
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
mt-1
">

{item.nilai}

</h2>


</motion.div>


))


}


</div>









{/* MAIN GRID */}



<div className="
grid
xl:grid-cols-3
gap-6
">







{/* GRAFIK */}


<div className="
xl:col-span-2
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-xl
font-bold
dark:text-white
mb-5
">

Perkembangan IP Semester

</h2>




<ResponsiveContainer

width="100%"

height={330}

>


<AreaChart data={nilaiData}>


<XAxis

dataKey="semester"

/>


<YAxis

domain={[0,4]}

/>


<Tooltip/>




<Area

type="monotone"

dataKey="ipk"

stroke="#2563eb"

fill="#2563eb"

fillOpacity={0.2}

/>



</AreaChart>



</ResponsiveContainer>




</div>









{/* AKTIVITAS */}



<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-6
">


<h2 className="
text-xl
font-bold
dark:text-white
mb-5
">

Aktivitas Terbaru

</h2>




<div className="
space-y-4
">


{

aktivitas.map((item,index)=>(



<div

key={index}

className="
flex
gap-3
items-start
"


>


<div className="
w-3
h-3
bg-blue-600
rounded-full
mt-2
">

</div>


<p className="
dark:text-gray-300
text-gray-600
">

{item}

</p>


</div>


))


}



</div>



</div>







</div>









{/* JADWAL */}



<div className="
mt-6
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-6
">


<div className="
flex
items-center
gap-3
mb-5
">


<Clock className="text-blue-700"/>


<h2 className="
text-xl
font-bold
dark:text-white
">

Jadwal Hari Ini

</h2>


</div>






<div className="
grid
md:grid-cols-2
gap-5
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


<p className="
text-blue-700
font-bold
text-lg
">

{item.jam}

</p>


<h3 className="
font-semibold
dark:text-white
mt-2
">

{item.matkul}

</h3>


<p className="
text-gray-500
dark:text-gray-400
mt-1
">

📍 {item.ruang}

</p>


</div>


))


}



</div>



</div>









</div>


)

}