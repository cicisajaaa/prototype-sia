import {
    useState
} from "react";


import {
    BarChart3,
    Users,
    Award,
    BookOpen
} from "lucide-react";


import {
    mahasiswa
} from "../../data/dummyData";



export default function RekapNilai(){


const [matkul,setMatkul]=useState(
"Pemrograman Web"
);



const nilaiTersimpan =
JSON.parse(
localStorage.getItem("nilai")
);




const data =

nilaiTersimpan?.data

?

nilaiTersimpan.data

:

mahasiswa.map(item=>({

...item,

tugas:0,

uts:0,

uas:0,

akhir:0,

grade:""

}));







function rataRata(){


const total = data.reduce(

(a,b)=>

a + Number(b.akhir),

0

);



return data.length

?

(total/data.length)
.toFixed(2)

:

0;


}





function jumlahLulus(){


return data.filter(

(item)=>

Number(item.akhir)>=65

).length;


}







return(


<div className="w-full">





<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Rekap Nilai Mahasiswa

</h1>


<p className="
text-gray-500
mt-2
">

Monitoring hasil penilaian mahasiswa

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
gap-4
items-center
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
gap-4
items-center
">


<div className="
bg-green-100
text-green-700
p-4
rounded-xl
">

<Award/>

</div>



<div>


<p className="
text-gray-500
">

Rata-rata Nilai

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{rataRata()}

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
gap-4
items-center
">


<div className="
bg-purple-100
text-purple-700
p-4
rounded-xl
">

<BarChart3/>

</div>


<div>


<p className="
text-gray-500
">

Mahasiswa Lulus

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{jumlahLulus()}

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

Mata Kuliah

</label>



<select


value={matkul}


onChange={(e)=>
setMatkul(e.target.value)
}



className="
mt-3
w-full
border
rounded-xl
p-3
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
dark:text-white
font-semibold
">

{item.nama}

</td>


<td className="
text-center
">

{item.tugas}

</td>


<td className="
text-center
">

{item.uts}

</td>


<td className="
text-center
">

{item.uas}

</td>


<td className="
text-center
font-bold
text-blue-700
">

{item.akhir}

</td>


<td className="
text-center
font-bold
">

{item.grade}

</td>


</tr>


))


}



</tbody>


</table>



</div>






</div>


)

}