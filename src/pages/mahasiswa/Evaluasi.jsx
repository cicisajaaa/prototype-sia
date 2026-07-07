import {
    useState
} from "react";


import {
    evaluasi
} from "../../data/dummyData";


import {
    Star,
    Send,
    CheckCircle,
    Users
} from "lucide-react";


import {
    motion
} from "framer-motion";



export default function Evaluasi(){



const [nilai,setNilai]=useState({});

const [komentar,setKomentar]=useState({});

const [terkirim,setTerkirim]=useState(false);






function simpanNilai(index,value){


setNilai({

...nilai,

[index]:value

});


}







function simpanKomentar(index,value){


setKomentar({

...komentar,

[index]:value

});


}







function kirimEvaluasi(){



localStorage.setItem(

"evaluasi",

JSON.stringify({

nilai,

komentar

})

);



setTerkirim(true);



alert(
"Evaluasi dosen berhasil dikirim"
);


}








const totalEvaluasi =
evaluasi.length;





const rataRata =

Object.values(nilai).length

?

(
Object.values(nilai)
.reduce(
(a,b)=>a+Number(b),
0
)
/
Object.values(nilai).length
).toFixed(1)

:

0;







return(


<div className="w-full">





{/* HEADER */}


<div className="mb-8">


<h1 className="
text-4xl
font-bold
dark:text-white
">

Evaluasi Dosen

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Berikan penilaian terhadap proses pembelajaran dosen

</p>


</div>









{/* STAT CARD */}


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

<Users/>

</div>


<div>


<p className="
text-gray-500
dark:text-gray-400
">

Jumlah Dosen

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{totalEvaluasi}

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

<Star/>

</div>


<div>


<p className="
text-gray-500
dark:text-gray-400
">

Rata-rata Nilai

</p>


<h2 className="
text-3xl
font-bold
text-yellow-600
">

{rataRata}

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

Status

</p>


<h2 className="
text-xl
font-bold
text-green-600
">

{

terkirim

?

"Selesai"

:

"Belum"

}

</h2>


</div>


</div>




</div>









{/* LIST EVALUASI */}


<div className="
space-y-6
">



{

evaluasi.map((item,index)=>(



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
p-8
"


>



<div className="
flex
justify-between
items-start
mb-5
">


<div>


<h2 className="
text-xl
font-bold
dark:text-white
">

{item.dosen}

</h2>


<p className="
text-gray-500
dark:text-gray-400
">

{item.matkul}

</p>


</div>





<div className="
flex
gap-1
">


{

[1,2,3,4,5]
.map((star)=>(


<Star

key={star}

size={22}

className={

Number(nilai[index])>=star

?

"fill-yellow-400 text-yellow-400"

:

"text-gray-300"

}


/>


))


}


</div>



</div>








<select


className="
w-full
p-3
border
rounded-xl
dark:bg-gray-800
dark:border-gray-700
dark:text-white
"


value={nilai[index] || ""}



onChange={(e)=>
simpanNilai(
index,
e.target.value
)
}


>


<option value="">

Pilih Rating

</option>


<option value="5">

⭐⭐⭐⭐⭐ Sangat Baik

</option>


<option value="4">

⭐⭐⭐⭐ Baik

</option>


<option value="3">

⭐⭐⭐ Cukup

</option>


<option value="2">

⭐⭐ Kurang

</option>


<option value="1">

⭐ Buruk

</option>



</select>








<textarea


rows="3"


placeholder="Tambahkan komentar evaluasi..."



value={
komentar[index] || ""
}



onChange={(e)=>
simpanKomentar(
index,
e.target.value
)
}



className="
mt-4
w-full
p-3
border
rounded-xl
dark:bg-gray-800
dark:border-gray-700
dark:text-white
"



/>







</motion.div>


))


}



</div>







<button


onClick={kirimEvaluasi}



className="
mt-8
flex
items-center
gap-2
bg-blue-700
hover:bg-blue-800
text-white
px-8
py-3
rounded-xl
font-semibold
"


>


<Send size={18}/>


Kirim Evaluasi


</button>







</div>


)

}