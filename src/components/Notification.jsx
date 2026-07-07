import {
    Bell,
    Check
} from "lucide-react";


import {
    useState
} from "react";


import {
    notifikasi
} from "../data/notifikasi";



export default function Notification(){



const [open,setOpen]=useState(false);


const [read,setRead]=useState([]);




const user =
JSON.parse(localStorage.getItem("user"));





const data =
notifikasi.filter((item)=>

item.role==="semua"
||
item.role===user?.role

);




function baca(id){


setRead([

...read,

id

]);


}





const belumDibaca =
data.filter(
(item)=>
!read.includes(item.id)

).length;






return(


<div className="
relative
">


<button

onClick={()=>
setOpen(!open)
}

className="
relative
p-3
rounded-full
hover:bg-gray-100
dark:hover:bg-gray-800
"

>


<Bell/>


{

belumDibaca>0 &&

<span className="
absolute
top-0
right-0
bg-red-600
text-white
text-xs
rounded-full
w-5
h-5
flex
items-center
justify-center
">

{belumDibaca}

</span>

}


</button>







{

open &&


<div className="
absolute
right-0
mt-3
w-96
bg-white
dark:bg-gray-900
shadow-xl
rounded-2xl
p-4
z-50
">


<h3 className="
font-bold
text-lg
dark:text-white
mb-4
">

Notifikasi

</h3>






{

data.map((item)=>(


<div

key={item.id}

onClick={()=>baca(item.id)}

className={`
p-4
rounded-xl
mb-3
cursor-pointer
border
${read.includes(item.id)
?
"opacity-50"
:
"bg-blue-50 dark:bg-gray-800"
}
`}


>



<div className="
flex
justify-between
">


<h4 className="
font-semibold
dark:text-white
">

{item.judul}

</h4>


{

read.includes(item.id)

&&

<Check
size={18}
className="text-green-600"
/>

}


</div>




<p className="
text-sm
text-gray-500
mt-1
">

{item.pesan}

</p>


<span className="
text-xs
text-gray-400
">

{item.waktu}

</span>



</div>


))


}




</div>


}



</div>


)

}