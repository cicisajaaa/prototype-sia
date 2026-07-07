import {
    useState
} from "react";


import {
    FileText,
    Send,
    Clock,
    Trash2,
    CheckCircle,
    ClipboardList
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function Surat(){


const [jenis,setJenis]=useState("");

const [tujuan,setTujuan]=useState("");

const [keperluan,setKeperluan]=useState("");



const [riwayat,setRiwayat]=useState(()=>{


const data =
localStorage.getItem("surat");


return data
?
JSON.parse(data)
:
[];


});






function ajukanSurat(){


if(
!jenis ||
!tujuan ||
!keperluan
){


alert(
"Lengkapi seluruh data pengajuan"
);


return;

}



const suratBaru={


id:
"SRT-"+Date.now(),


jenis,

tujuan,

keperluan,


tanggal:
new Date()
.toLocaleDateString(
"id-ID"
),


status:"Diproses"


};




const update=[

...riwayat,

suratBaru

];



setRiwayat(update);



localStorage.setItem(

"surat",

JSON.stringify(update)

);




setJenis("");

setTujuan("");

setKeperluan("");



alert(
"Pengajuan surat berhasil dikirim"
);


}







function hapusSurat(id){


const update =

riwayat.filter(

(item)=>
item.id!==id

);



setRiwayat(update);



localStorage.setItem(

"surat",

JSON.stringify(update)

);


}






return(


<div className="w-full">





{/* HEADER */}


<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Pengajuan Surat Akademik

</h1>



<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Layanan administrasi akademik mahasiswa

</p>


</div>








{/* STATISTIC */}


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

<ClipboardList/>

</div>



<div>

<p className="
text-gray-500
dark:text-gray-400
">

Total Pengajuan

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{riwayat.length}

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
bg-yellow-100
text-yellow-700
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

Diproses

</p>


<h2 className="
text-3xl
font-bold
text-yellow-600
">

{

riwayat.filter(

(item)=>
item.status==="Diproses"

).length

}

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

<CheckCircle/>

</div>



<div>

<p className="
text-gray-500
dark:text-gray-400
">

Selesai

</p>


<h2 className="
text-3xl
font-bold
text-green-600
">

0

</h2>


</div>


</div>




</div>









{/* MAIN CONTENT */}



<div className="
grid
xl:grid-cols-3
gap-8
">







{/* FORM */}


<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-8
h-fit
">


<div className="
flex
items-center
gap-3
mb-6
">


<div className="
bg-blue-100
text-blue-700
p-3
rounded-xl
">

<FileText/>

</div>



<h2 className="
text-xl
font-bold
dark:text-white
">

Form Pengajuan

</h2>


</div>






<select


value={jenis}


onChange={(e)=>
setJenis(e.target.value)
}


className="
w-full
p-3
rounded-xl
border
dark:bg-gray-800
dark:border-gray-700
dark:text-white
mb-4
"


>


<option value="">

Pilih Jenis Surat

</option>


<option>

Surat Aktif Kuliah

</option>


<option>

Surat PKL

</option>


<option>

Surat Penelitian

</option>


<option>

Surat Keterangan Nilai

</option>


</select>








<input


value={tujuan}


onChange={(e)=>
setTujuan(e.target.value)
}



placeholder="Tujuan Surat"



className="
w-full
p-3
rounded-xl
border
dark:bg-gray-800
dark:border-gray-700
dark:text-white
mb-4
"

/>








<textarea


value={keperluan}


onChange={(e)=>
setKeperluan(e.target.value)
}



placeholder="Keperluan surat"



rows="6"



className="
w-full
p-3
rounded-xl
border
dark:bg-gray-800
dark:border-gray-700
dark:text-white
"


/>







<button


onClick={ajukanSurat}



className="
mt-5
w-full
flex
justify-center
items-center
gap-2
bg-blue-700
hover:bg-blue-800
text-white
py-3
rounded-xl
font-semibold
transition
"


>


<Send size={18}/>


Ajukan Surat


</button>





</div>









{/* RIWAYAT */}


<div className="
xl:col-span-2
">



<div className="
flex
justify-between
items-center
mb-5
">


<h2 className="
text-2xl
font-bold
dark:text-white
">

Riwayat Pengajuan

</h2>


<div className="
bg-blue-100
text-blue-700
px-4
py-2
rounded-xl
font-semibold
">

{riwayat.length} Surat

</div>


</div>









{

riwayat.length===0

?


<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-10
text-center
text-gray-500
">


<FileText

size={50}

className="
mx-auto
mb-4
"

/>


Belum ada pengajuan surat


</div>



:


<div className="
space-y-5
">



{

riwayat.map((item,index)=>(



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
p-7
border
dark:border-gray-700
"


>



<div className="
flex
justify-between
items-start
"


>


<div>


<h3 className="
text-xl
font-bold
dark:text-white
">

{item.jenis}

</h3>


<p className="
text-gray-500
dark:text-gray-400
mt-1
">

Nomor:
{item.id}

</p>


</div>






<div className="flex items-center gap-3">


<div className="
flex
items-center
gap-2
bg-yellow-100
text-yellow-700
px-4
py-2
rounded-xl
font-semibold
">

<Clock size={18}/>

{item.status}

</div>




<button


onClick={()=>hapusSurat(item.id)}


className="
text-red-500
hover:text-red-700
"


>

<Trash2 size={20}/>

</button>



</div>



</div>








<div className="
grid
md:grid-cols-3
gap-5
mt-6
text-gray-600
dark:text-gray-300
">


<div>

<p className="text-sm text-gray-400">

Tanggal

</p>

<p className="font-semibold">

{item.tanggal}

</p>

</div>





<div>

<p className="text-sm text-gray-400">

Tujuan

</p>

<p className="font-semibold">

{item.tujuan}

</p>

</div>





<div>

<p className="text-sm text-gray-400">

Keperluan

</p>

<p className="font-semibold">

{item.keperluan}

</p>

</div>



</div>






</motion.div>



))


}



</div>



}



</div>





</div>






</div>


)

}