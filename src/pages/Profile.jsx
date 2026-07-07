export default function Profile(){


const user =
JSON.parse(localStorage.getItem("user"));


return(

<div>


<h1 className="text-3xl font-bold mb-5">

Profil Pengguna

</h1>



<div className="
bg-white
rounded-xl
shadow
p-8
w-96
">


<div className="
w-20
h-20
rounded-full
bg-blue-700
text-white
flex
items-center
justify-center
text-3xl
font-bold
mb-5
">

{user.nama.charAt(0)}

</div>



<h2 className="text-xl font-bold">

{user.nama}

</h2>


<p>

Role :
{user.role}

</p>


{
user.nim &&
<p>

NIM :
{user.nim}

</p>

}



{
user.prodi &&
<p>

Prodi :
{user.prodi}

</p>

}



</div>


</div>


)

}
