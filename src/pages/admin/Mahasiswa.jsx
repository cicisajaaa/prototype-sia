import {
    useState
} from "react";


import {
    Users,
    Search,
    Plus,
    Trash2,
    Edit
} from "lucide-react";


import {
    mahasiswa as dataMahasiswa
} from "../../data/dummyData";


import {
    motion
} from "framer-motion";



export default function Mahasiswa(){



const [mahasiswa,setMahasiswa]=useState(()=>{


const data =
localStorage.getItem("mahasiswa");


return data
?
JSON.parse(data)
:
dataMahasiswa;


});



const [cari,setCari]=useState("");



const [form,setForm]=useState({

nim:"",
nama:"",
kelas:"",
prodi:"Teknik Informatika",
semester:5

});



const [editIndex,setEditIndex]=useState(null);







function simpan(){


let baru=[...mahasiswa];



if(editIndex!==null){


baru[editIndex]=form;


}

else{


baru.push(form);


}



setMahasiswa(baru);



localStorage.setItem(

"mahasiswa",

JSON.stringify(baru)

);



setForm({

nim:"",
nama:"",
kelas:"",
prodi:"Teknik Informatika",
semester:5

});


setEditIndex(null);


}







function hapus(index){


const baru =
mahasiswa.filter(
(_,i)=>i!==index
);


setMahasiswa(baru);


localStorage.setItem(

"mahasiswa",

JSON.stringify(baru)

);


}







function edit(index){


setForm(mahasiswa[index]);

setEditIndex(index);


}









const hasil =
mahasiswa.filter((item)=>

item.nama
.toLowerCase()
.includes(
cari.toLowerCase()
)

||

item.nim.includes(cari)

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

Kelola Data Mahasiswa

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Manajemen data mahasiswa sistem akademik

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
rounded-2xl
shadow-lg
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

<Users/>

</div>


<div>


<p className="
text-gray-500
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
"Edit Mahasiswa"
:
"Tambah Mahasiswa"

}

</h2>





<div className="
grid
md:grid-cols-2
gap-4
">



<input

placeholder="NIM"

value={form.nim}

onChange={(e)=>
setForm({
...form,
nim:e.target.value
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

placeholder="Nama Mahasiswa"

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

placeholder="Kelas"

value={form.kelas}

onChange={(e)=>
setForm({
...form,
kelas:e.target.value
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

placeholder="Semester"

type="number"

value={form.semester}

onChange={(e)=>
setForm({
...form,
semester:Number(e.target.value)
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
"Tambah Mahasiswa"

}


</button>



</div>









{/* SEARCH */}


<div className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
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


placeholder="Cari mahasiswa..."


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
NIM
</th>


<th>
Nama
</th>


<th>
Kelas
</th>


<th>
Semester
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

{item.kelas}

</td>




<td className="
text-center
dark:text-gray-300
">

{item.semester}

</td>




<td>


<div className="
flex
gap-3
justify-center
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