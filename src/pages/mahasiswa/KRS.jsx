import { mataKuliah } from "../../data/dummyData";

import {
    useState
} from "react";


import {
    BookOpen,
    CheckCircle,
    CalendarDays,
    Save,
    Trash2
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function KRS(){



const [ambil,setAmbil]=useState(()=>{


const data =
localStorage.getItem("krs");


return data
?
JSON.parse(data)
:
[];


});



const [status,setStatus]=useState(()=>{


return localStorage.getItem("statusKRS")
||
"Draft";


});






function pilih(matkul){



const sudahAda =
ambil.find(
(item)=>item.kode===matkul.kode
);



if(sudahAda){

alert(
"Mata kuliah sudah dipilih"
);

return;

}




const totalSKS =
ambil.reduce(
(total,item)=>
total+item.sks,
0
);



if(totalSKS + matkul.sks > 24){


alert(
"Maksimal pengambilan KRS adalah 24 SKS"
);


return;


}



setAmbil([

...ambil,

matkul

]);



}






function hapusKRS(kode){


setAmbil(

ambil.filter(

(item)=>
item.kode!==kode

)

);


}







const totalSKS =
ambil.reduce(

(total,item)=>
total+item.sks,

0

);






function simpanKRS(){



if(ambil.length===0){


alert(
"Pilih mata kuliah terlebih dahulu"
);


return;


}




localStorage.setItem(

"krs",

JSON.stringify(ambil)

);



localStorage.setItem(

"statusKRS",

"Tersimpan"

);



setStatus(
"Tersimpan"
);



alert(
"KRS berhasil disimpan"
);


}






function resetKRS(){


localStorage.removeItem("krs");

localStorage.setItem(
"statusKRS",
"Draft"
);


setAmbil([]);

setStatus("Draft");


}






return(



<div>



{/* HEADER */}

<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Pengisian KRS

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Kartu Rencana Studi Semester Aktif

</p>


</div>






{/* STATISTIC */}


<div className="
grid
md:grid-cols-3
gap-5
mb-8
">





<motion.div

whileHover={{
scale:1.03
}}

className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
p-6
flex
gap-4
items-center
"

>


<div className="
bg-blue-100
text-blue-700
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

{ambil.length}

</h2>


</div>


</motion.div>






<motion.div

whileHover={{
scale:1.03
}}

className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
p-6
flex
gap-4
items-center
"

>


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

Total SKS

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{totalSKS}

</h2>


</div>


</motion.div>






<motion.div

whileHover={{
scale:1.03
}}

className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
p-6
flex
gap-4
items-center
"

>


<div className="
bg-purple-100
text-purple-700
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

Status KRS

</p>


<h2 className="
text-xl
font-bold
dark:text-white
">

{status}

</h2>


</div>


</motion.div>



</div>









{/* TABLE */}



<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow
overflow-hidden
">


<div className="
p-6
border-b
dark:border-gray-700
">


<h2 className="
text-xl
font-bold
dark:text-white
">

Daftar Mata Kuliah

</h2>


</div>





<table className="
w-full
">


<thead className="
bg-gray-50
dark:bg-gray-800
">


<tr className="dark:text-white">


<th className="p-4 text-left">
Kode
</th>


<th className="text-left">
Mata Kuliah
</th>


<th>
SKS
</th>


<th>
Aksi
</th>


</tr>


</thead>





<tbody>


{

mataKuliah.map((item,index)=>(


<tr

key={index}

className="
border-t
dark:border-gray-700
hover:bg-gray-50
dark:hover:bg-gray-800
"


>


<td className="
p-4
dark:text-white
">

{item.kode}

</td>



<td className="
dark:text-white
font-medium
">

{item.nama}

</td>



<td className="
dark:text-white
text-center
">

{item.sks}

</td>




<td className="text-center">


<button


disabled={
ambil.some(
(x)=>x.kode===item.kode
)
}



onClick={()=>pilih(item)}



className={

ambil.some(
(x)=>x.kode===item.kode
)

?

"bg-gray-400 text-white px-4 py-2 rounded-xl"

:

"bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl"

}



>


{

ambil.some(
(x)=>x.kode===item.kode
)

?

"✓ Dipilih"

:

"Ambil"

}


</button>


</td>


</tr>



))


}


</tbody>



</table>


</div>









{/* BUTTON */}



<div className="
flex
justify-end
gap-4
mt-6
">


<button

onClick={resetKRS}

className="
flex
items-center
gap-2
bg-red-600
text-white
px-5
py-3
rounded-xl
hover:bg-red-700
"

>

<Trash2 size={18}/>

Reset

</button>





<button

onClick={simpanKRS}

className="
flex
items-center
gap-2
bg-green-600
text-white
px-6
py-3
rounded-xl
hover:bg-green-700
"

>

<Save size={18}/>

Simpan KRS

</button>



</div>









{/* KRS TERPILIH */}



<div className="
mt-8
bg-gradient-to-r
from-blue-700
to-blue-500
rounded-2xl
p-6
text-white
shadow-xl
">


<h2 className="
text-xl
font-bold
mb-4
">

KRS Terpilih

</h2>




{

ambil.length===0

?

<p className="text-blue-100">

Belum ada mata kuliah dipilih

</p>



:


ambil.map((item,index)=>(



<div

key={index}

className="
bg-white/20
rounded-xl
p-3
mb-3
flex
justify-between
items-center
"


>


<div>

<p className="font-semibold">

{item.nama}

</p>


<p className="text-sm text-blue-100">

{item.kode}

</p>


</div>



<div className="flex items-center gap-4">


<span>

{item.sks} SKS

</span>



<button

onClick={()=>hapusKRS(item.kode)}

className="
text-red-200
hover:text-white
"

>

×


</button>


</div>


</div>



))


}



</div>





</div>



)

}