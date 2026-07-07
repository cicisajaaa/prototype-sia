import {
    useState
} from "react";


import {
    BookOpen,
    Search,
    Plus,
    Edit,
    Trash2
} from "lucide-react";


import {
    mataKuliah as dataMataKuliah
} from "../../data/dummyData";


import {
    motion
} from "framer-motion";



export default function MataKuliah(){



const [matkul,setMatkul]=useState(()=>{


const data =
localStorage.getItem("mataKuliah");


return data
?
JSON.parse(data)
:
dataMataKuliah;


});




const [cari,setCari]=useState("");




const [form,setForm]=useState({

kode:"",
nama:"",
sks:3

});




const [editIndex,setEditIndex]=useState(null);









function simpan(){


let baru=[...matkul];



if(editIndex!==null){


baru[editIndex]=form;


}

else{


baru.push(form);


}



setMatkul(baru);



localStorage.setItem(

"mataKuliah",

JSON.stringify(baru)

);



setForm({

kode:"",
nama:"",
sks:3

});



setEditIndex(null);


}







function edit(index){


setForm(matkul[index]);

setEditIndex(index);


}







function hapus(index){


const baru =
matkul.filter(
(_,i)=>i!==index
);



setMatkul(baru);



localStorage.setItem(

"mataKuliah",

JSON.stringify(baru)

);


}









const hasil =
matkul.filter((item)=>

item.nama
.toLowerCase()
.includes(
cari.toLowerCase()
)

||

item.kode
.toLowerCase()
.includes(
cari.toLowerCase()
)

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

Kelola Mata Kuliah

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Manajemen daftar mata kuliah akademik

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

<BookOpen/>

</div>



<div>


<p className="
text-gray-500
">

Total Mata Kuliah

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{matkul.length}

</h2>


</div>


</div>




</div>









{/* FORM */}



<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-6
mb-8
">


<h2 className="
text-xl
font-bold
dark:text-white
mb-5
">

{

editIndex!==null
?
"Edit Mata Kuliah"
:
"Tambah Mata Kuliah"

}

</h2>







<div className="
grid
md:grid-cols-3
gap-4
">



<input


placeholder="Kode Mata Kuliah"


value={form.kode}


onChange={(e)=>

setForm({

...form,

kode:e.target.value

})

}


className="
border
rounded-xl
p-3
dark:bg-gray-800
dark:text-white
"

/>








<input


placeholder="Nama Mata Kuliah"


value={form.nama}


onChange={(e)=>

setForm({

...form,

nama:e.target.value

})

}


className="
border
rounded-xl
p-3
dark:bg-gray-800
dark:text-white
"

/>








<input


type="number"


placeholder="SKS"


value={form.sks}


onChange={(e)=>

setForm({

...form,

sks:Number(e.target.value)

})

}


className="
border
rounded-xl
p-3
dark:bg-gray-800
dark:text-white
"

/>



</div>







<button


onClick={simpan}


className="
mt-5
flex
items-center
gap-2
bg-blue-700
hover:bg-blue-800
text-white
px-6
py-3
rounded-xl
"


>


<Plus size={18}/>


{

editIndex!==null
?
"Simpan Perubahan"
:
"Tambah Mata Kuliah"

}



</button>



</div>









{/* SEARCH */}



<div className="
bg-white
dark:bg-gray-900
shadow-lg
rounded-2xl
p-5
mb-8
">


<div className="
flex
items-center
gap-3
border
rounded-xl
px-4
">


<Search

className="text-gray-400"

/>



<input


placeholder="Cari mata kuliah..."


value={cari}


onChange={(e)=>
setCari(e.target.value)
}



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
Kode
</th>


<th>
Nama Mata Kuliah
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

{item.kode}

</td>




<td className="
font-semibold
dark:text-white
">

{item.nama}

</td>




<td className="
text-center
dark:text-gray-300
">

{item.sks}

</td>






<td>


<div className="
flex
justify-center
gap-4
">



<button

onClick={()=>edit(index)}

className="
text-blue-600
"

>

<Edit size={18}/>

</button>






<button

onClick={()=>hapus(index)}

className="
text-red-600
"

>

<Trash2 size={18}/>

</button>



</div>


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