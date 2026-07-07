import {
    CreditCard,
    CheckCircle,
    Clock,
    Receipt
} from "lucide-react";


import {
    useState
} from "react";


import {
    motion
} from "framer-motion";


import {
    pembayaranUKT
} from "../../data/dummyData";



export default function UKT(){



const [data,setData]=useState(
pembayaranUKT[0]
);



function bayar(){


const update={

...data,

status:"Lunas"

};


setData(update);


alert(
"Pembayaran UKT berhasil disimulasikan"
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

Monitoring UKT / SPP

</h1>


<p className="
text-gray-500
dark:text-gray-400
mt-2
">

Informasi tagihan dan status pembayaran akademik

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

<Receipt/>

</div>



<div>

<p className="
text-gray-500
dark:text-gray-400
">

Semester

</p>


<h2 className="
text-3xl
font-bold
dark:text-white
">

{data.semester}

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
gap-5
">


<div className="
bg-yellow-100
text-yellow-700
p-4
rounded-xl
">

<CreditCard/>

</div>



<div>

<p className="
text-gray-500
dark:text-gray-400
">

Total Tagihan

</p>


<h2 className="
text-2xl
font-bold
dark:text-white
">

Rp {data.tagihan.toLocaleString()}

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


<h2 className={

data.status==="Lunas"

?

"text-2xl font-bold text-green-600"

:

"text-2xl font-bold text-red-600"

}

>

{data.status}

</h2>


</div>


</div>





</div>









{/* CONTENT */}



<div className="
grid
xl:grid-cols-3
gap-8
">









{/* DETAIL PEMBAYARAN */}


<motion.div

whileHover={{
scale:1.02
}}


className="
xl:col-span-2
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-8
"


>


<h2 className="
text-2xl
font-bold
dark:text-white
mb-6
">

Detail Pembayaran UKT

</h2>






<div className="
grid
md:grid-cols-2
gap-6
">


<div>


<p className="
text-gray-500
dark:text-gray-400
">

Semester

</p>


<h3 className="
text-xl
font-bold
dark:text-white
">

{data.semester}

</h3>


</div>





<div>


<p className="
text-gray-500
dark:text-gray-400
">

Nominal Tagihan

</p>


<h3 className="
text-xl
font-bold
dark:text-white
">

Rp {data.tagihan.toLocaleString()}

</h3>


</div>




<div>


<p className="
text-gray-500
dark:text-gray-400
">

Status Pembayaran

</p>


<span className={

data.status==="Lunas"

?

"inline-block mt-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl font-semibold"

:

"inline-block mt-2 bg-red-100 text-red-700 px-4 py-2 rounded-xl font-semibold"

}

>

{data.status}

</span>


</div>




<div>


<p className="
text-gray-500
dark:text-gray-400
">

Metode

</p>


<h3 className="
text-xl
font-bold
dark:text-white
">

Virtual Account

</h3>


</div>



</div>






{

data.status!=="Lunas"

&&


<button

onClick={bayar}

className="
mt-8
bg-blue-700
hover:bg-blue-800
text-white
px-6
py-3
rounded-xl
font-semibold
"

>

Bayar Sekarang

</button>


}



</motion.div>









{/* STATUS CARD */}


<div className="
bg-gradient-to-br
from-blue-700
to-blue-500
rounded-2xl
shadow-xl
p-8
text-white
">


<h2 className="
text-2xl
font-bold
mb-5
">

Informasi UKT

</h2>


<div className="
space-y-5
">


<div>

<p className="
text-blue-100
">

Periode Pembayaran

</p>


<p className="
font-semibold
">

Semester Aktif 2026

</p>


</div>




<div>

<p className="
text-blue-100
">

Batas Pembayaran

</p>


<p className="
font-semibold
">

30 Agustus 2026

</p>


</div>





<div>

<p className="
text-blue-100
">

Keterangan

</p>


<p className="
font-semibold
">

Pembayaran dilakukan melalui kanal resmi universitas

</p>


</div>


</div>


</div>







</div>








{/* RIWAYAT */}


<div className="
mt-8
bg-white
dark:bg-gray-900
rounded-2xl
shadow-lg
p-8
">


<h2 className="
text-2xl
font-bold
dark:text-white
mb-5
">

Riwayat Pembayaran

</h2>



<div className="
flex
justify-between
items-center
border-b
dark:border-gray-700
pb-4
">


<div>

<p className="
font-semibold
dark:text-white
">

UKT Semester {data.semester}

</p>


<p className="
text-gray-500
">

Rp {data.tagihan.toLocaleString()}

</p>


</div>



<div className="
flex
items-center
gap-2
text-green-600
font-semibold
">

<CheckCircle size={18}/>

{data.status}

</div>


</div>



</div>






</div>


)

}