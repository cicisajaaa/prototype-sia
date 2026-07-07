import {Outlet} from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";


export default function Layout(){


return(


<div className="
min-h-screen
bg-[#f5f7fb]
dark:bg-gray-950
">


<Sidebar/>




<div className="
ml-72
min-h-screen
">


<Navbar/>




<main className="
p-8
">

<Outlet/>

</main>




</div>



</div>


)

}