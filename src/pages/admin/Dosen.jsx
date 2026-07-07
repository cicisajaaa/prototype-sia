import {
    useState
} from "react";


import {
    Users,
    Search,
    Plus,
    Edit,
    Trash2
} from "lucide-react";


import {
    dataDosen
} from "../../data/dummyData";


import {
    motion
} from "framer-motion";



export default function Dosen(){



const [dosen,setDosen]=useState(()=>{


const data =
localStorage.getItem("dosen");


return data
?
JSON.parse(data)
:
dataDosen;


});




const [cari,setCari]=useState("");



const [form,setForm]=useState({

nidn:"",
nama:"",
prodi:""

});



const [editIndex,setEditIndex]=useState(null);







function simpan(){


let baru=[...dosen];



if(editIndex!==null){


baru[editIndex]=form;


}

else{


baru.push(form);


}



setDosen(baru);



localStorage.setItem(

"dosen",

JSON.stringify(baru)

);



setForm({

nidn:"",
nama:"",
prodi:""

});


setEditIndex(null);


}







function edit(index){


setForm(dosen[index]);

setEditIndex(index);


}







function hapus(index){


const baru =
dosen.filter(
(_,i)=>i!==index
);



setDosen(baru);



localStorage.setItem(

"dosen",

JSON.stringify(baru)

);



}







const hasil =
dosen.filter((item)=>

item.nama
.toLowerCase()
.includes(
cari.toLowerCase()
)

||

item.nidn.includes(cari)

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

Kelola Data Dosen

</h1>



<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Manajemen data dosen akademik UNISKA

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

Total Dosen

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{dosen.length}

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
"Edit Data Dosen"
:
"Tambah Data Dosen"

}

</h2>





<div className="
grid
md:grid-cols-3
gap-4
">



<input


placeholder="NIDN"


value={form.nidn}


onChange={(e)=>

setForm({

...form,

nidn:e.target.value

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


placeholder="Nama Dosen"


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


placeholder="Program Studi"


value={form.prodi}


onChange={(e)=>

setForm({

...form,

prodi:e.target.value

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
"Tambah Dosen"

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

className="
text-gray-400
"

/>



<input


placeholder="Cari dosen..."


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
NIDN
</th>


<th>
Nama Dosen
</th>


<th>
Program Studi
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

{item.nidn}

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