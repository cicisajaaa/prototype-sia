import { nilai } from "../../data/dummyData";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
    GraduationCap,
    BookOpen,
    Award,
    Download
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function KHS(){



function downloadPDF(){



const doc = new jsPDF();



doc.setFontSize(16);

doc.text(
"SISTEM INFORMASI AKADEMIK UNISKA",
20,
20
);



doc.setFontSize(12);

doc.text(
"KARTU HASIL STUDI (KHS)",
20,
30
);



doc.setFontSize(11);


doc.text(
"Nama : Noor Shahla Qeysha",
20,
45
);


doc.text(
"NIM : 2310010212",
20,
55
);


doc.text(
"Program Studi : Teknik Informatika",
20,
65
);


doc.text(
"Semester : Ganjil 2026",
20,
75
);




autoTable(doc,{


startY:90,


head:[

[
"Mata Kuliah",
"Tugas",
"UTS",
"UAS",
"Nilai Akhir",
"Grade"
]

],



body:

nilai.map(item=>[

item.mataKuliah,

item.tugas,

item.uts,

item.uas,

item.akhir,

getGrade(item.akhir)

])


});




doc.text(

"IP Semester : 3.75",

20,

180

);



doc.save(
"KHS_UNISKA.pdf"
);


}







function getGrade(nilai){


if(nilai>=85)
return "A";


if(nilai>=75)
return "B";


if(nilai>=65)
return "C";


return "D";


}







const totalSKS =
nilai.length * 3;




return(


<div>



{/* HEADER */}


<div className="flex justify-between items-center mb-8">


<div>


<h1 className="
text-4xl
font-bold
dark:text-white
">

Kartu Hasil Studi

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Riwayat nilai akademik mahasiswa

</p>


</div>





<button

onClick={downloadPDF}

className="
flex
items-center
gap-2
bg-blue-700
hover:bg-blue-800
text-white
px-5
py-3
rounded-xl
shadow-lg
"

>


<Download size={20}/>


Download PDF


</button>



</div>








{/* SUMMARY */}



<div className="
grid
md:grid-cols-3
gap-5
mb-8
">





<motion.div

whileHover={{
scale:1.05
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


<GraduationCap/>


</div>



<div>


<p className="
text-gray-500
dark:text-gray-400
">

IP Semester

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

3.75

</h2>


</div>


</motion.div>








<motion.div

whileHover={{
scale:1.05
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


<BookOpen/>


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
scale:1.05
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


<Award/>


</div>



<div>


<p className="
text-gray-500
dark:text-gray-400
">

Status

</p>


<h2 className="
text-xl
font-bold
text-green-600
">

Aktif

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

Detail Nilai Mata Kuliah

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
Mata Kuliah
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

nilai.map((item,index)=>(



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
font-medium
">

{item.mataKuliah}

</td>


<td className="text-center dark:text-white">
{item.tugas}
</td>


<td className="text-center dark:text-white">
{item.uts}
</td>


<td className="text-center dark:text-white">
{item.uas}
</td>


<td className="text-center font-bold dark:text-white">
{item.akhir}
</td>



<td className="
text-center
font-bold
text-blue-700
">

{getGrade(item.akhir)}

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