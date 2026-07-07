import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";


// Components
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";


// Public
import Home from "./pages/Home";
import Login from "./pages/Login";


// Profile
import Profile from "./pages/Profile";


// Mahasiswa
import MahasiswaDashboard 
from "./pages/mahasiswa/Dashboard";

import KRS 
from "./pages/mahasiswa/KRS";

import KHS 
from "./pages/mahasiswa/KHS";

import Jadwal 
from "./pages/mahasiswa/Jadwal";

import Surat 
from "./pages/mahasiswa/Surat";

import UKT 
from "./pages/mahasiswa/UKT";

import Evaluasi 
from "./pages/mahasiswa/Evaluasi";


// Dosen
import DosenDashboard 
from "./pages/dosen/Dashboard";

import InputNilai 
from "./pages/dosen/InputNilai";

import JadwalMengajar 
from "./pages/dosen/JadwalMengajar";

import RekapNilai from "./pages/dosen/RekapNilai";

import MahasiswaDosen from "./pages/dosen/Mahasiswa";
// Admin
import AdminDashboard 
from "./pages/admin/Dashboard";

import Mahasiswa 
from "./pages/admin/Mahasiswa";

import Dosen 
from "./pages/admin/Dosen";

import MataKuliah 
from "./pages/admin/MataKuliah";





function App(){


return(


<BrowserRouter>


<Routes>



{/* PUBLIC */}

<Route 
path="/" 
element={<Home/>}
/>


<Route 
path="/login" 
element={<Login/>}
/>







{/* DASHBOARD AREA */}

<Route element={<Layout/>}>




{/* ================= MAHASISWA ================= */}



<Route

path="/mahasiswa"

element={

<ProtectedRoute role="mahasiswa">

<MahasiswaDashboard/>

</ProtectedRoute>

}

/>



<Route

path="/mahasiswa/krs"

element={

<ProtectedRoute role="mahasiswa">

<KRS/>

</ProtectedRoute>

}

/>



<Route

path="/mahasiswa/khs"

element={

<ProtectedRoute role="mahasiswa">

<KHS/>

</ProtectedRoute>

}

/>



<Route

path="/mahasiswa/jadwal"

element={

<ProtectedRoute role="mahasiswa">

<Jadwal/>

</ProtectedRoute>

}

/>



<Route

path="/mahasiswa/surat"

element={

<ProtectedRoute role="mahasiswa">

<Surat/>

</ProtectedRoute>

}

/>



<Route

path="/mahasiswa/ukt"

element={

<ProtectedRoute role="mahasiswa">

<UKT/>

</ProtectedRoute>

}

/>



<Route

path="/mahasiswa/evaluasi"

element={

<ProtectedRoute role="mahasiswa">

<Evaluasi/>

</ProtectedRoute>

}

/>







{/* ================= DOSEN ================= */}



<Route

path="/dosen"

element={

<ProtectedRoute role="dosen">

<DosenDashboard/>

</ProtectedRoute>

}

/>





<Route

path="/dosen/nilai"

element={

<ProtectedRoute role="dosen">

<InputNilai/>

</ProtectedRoute>

}

/>





<Route

path="/dosen/jadwal"

element={

<ProtectedRoute role="dosen">

<JadwalMengajar/>

</ProtectedRoute>

}

/>


<Route

path="/dosen/mahasiswa"

element={

<ProtectedRoute role="dosen">

<MahasiswaDosen/>

</ProtectedRoute>

}

/>



<Route

path="/dosen/rekap"

element={

<ProtectedRoute role="dosen">

<RekapNilai/>

</ProtectedRoute>

}

/>


{/* ================= ADMIN ================= */}



<Route

path="/admin"

element={

<ProtectedRoute role="admin">

<AdminDashboard/>

</ProtectedRoute>

}

/>



<Route

path="/admin/mahasiswa"

element={

<ProtectedRoute role="admin">

<Mahasiswa/>

</ProtectedRoute>

}

/>



<Route

path="/admin/dosen"

element={

<ProtectedRoute role="admin">

<Dosen/>

</ProtectedRoute>

}

/>



<Route

path="/admin/matakuliah"

element={

<ProtectedRoute role="admin">

<MataKuliah/>

</ProtectedRoute>

}

/>







{/* PROFILE */}



<Route

path="/profile"

element={

<Profile/>

}

/>





</Route>





{/* ERROR */}

<Route

path="*"

element={

<div className="p-10 text-center">

<h1 className="text-3xl font-bold">

404 - Halaman Tidak Ditemukan

</h1>

</div>

}

/>



</Routes>



</BrowserRouter>


)

}


export default App;