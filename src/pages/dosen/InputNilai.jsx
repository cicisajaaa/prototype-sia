import {
    useState
} from "react";


import {
    mahasiswa
} from "../../data/dummyData";


import {
    Save,
    Users,
    BookOpen
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function InputNilai(){



const [matkul,setMatkul]=useState(
"Pemrograman Web"
);



const [data,setData]=useState(

mahasiswa.map(item=>({

...item,

tugas:0,

uts:0,

uas:0,

akhir:0,

grade:""

}))

);







function hitungGrade(nilai){


if(nilai>=85)
return "A";


if(nilai>=75)
return "B";


if(nilai>=65)
return "C";


if(nilai>=50)
return "D";


return "E";


}








function ubahNilai(index,field,value){



let baru=[...data];


baru[index][field]=Number(value);



const akhir =

(
baru[index].tugas*0.3+
baru[index].uts*0.3+
baru[index].uas*0.4

).toFixed(2);



baru[index].akhir=akhir;


baru[index].grade=
hitungGrade(Number(akhir));



setData(baru);



}







function simpan(){



localStorage.setItem(

"nilai",

JSON.stringify({

mataKuliah:matkul,

data

})

);



alert(
"Nilai berhasil disimpan"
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

Input Nilai Mahasiswa

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Kelola nilai akademik mahasiswa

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

Jumlah Mahasiswa

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{data.length}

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
gap-4
">


<div className="
bg-purple-100
text-purple-700
p-4
rounded-xl
">

<BookOpen/>

</div>



<div>


<p className="
text-gray-500
">

Mata Kuliah

</p>


<h2 className="
text-xl
font-bold
dark:text-white
">

{matkul}

</h2>


</div>



</div>




</div>









{/* FILTER */}



<div className="
bg-white
dark:bg-gray-900
shadow-lg
rounded-2xl
p-6
mb-8
">


<label className="
font-semibold
dark:text-white
">

Pilih Mata Kuliah

</label>



<select


value={matkul}


onChange={(e)=>
setMatkul(e.target.value)
}


className="
mt-3
border
rounded-xl
p-3
w-full
dark:bg-gray-800
dark:text-white
"


>


<option>
Pemrograman Web
</option>


<option>
Basis Data
</option>


<option>
Manajemen Perangkat Lunak
</option>


</select>


</div>









{/* TABLE */}



<motion.div

className="
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
overflow-hidden
"


>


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
Tugas
</th>


<th>
UTS
</th>


<th>
UAS
</th>


<th>
Akhir
</th>


<th>
Grade
</th>


</tr>


</thead>





<tbody>


{

data.map((item,index)=>(



<tr

key={index}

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





<td>

<input

type="number"

value={item.tugas}

onChange={(e)=>
ubahNilai(
index,
"tugas",
e.target.value
)
}

className="
border
rounded-lg
w-20
p-2
text-center
"

/>

</td>





<td>

<input

type="number"

value={item.uts}

onChange={(e)=>
ubahNilai(
index,
"uts",
e.target.value
)
}

className="
border
rounded-lg
w-20
p-2
text-center
"

/>

</td>






<td>

<input

type="number"

value={item.uas}

onChange={(e)=>
ubahNilai(
index,
"uas",
e.target.value
)
}

className="
border
rounded-lg
w-20
p-2
text-center
"

/>

</td>







<td className="
font-bold
text-blue-700
text-center
">

{item.akhir}

</td>





<td className="
font-bold
text-center
">

{item.grade}

</td>



</tr>


))


}



</tbody>


</table>


</motion.div>








<button


onClick={simpan}



className="
mt-8
flex
items-center
gap-3
bg-blue-700
hover:bg-blue-800
text-white
px-8
py-3
rounded-xl
font-semibold
"


>


<Save size={20}/>


Simpan Nilai


</button>







</div>


)

}