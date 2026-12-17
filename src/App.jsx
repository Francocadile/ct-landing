// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Seo from "./components/Seo.jsx";
import Home from "./Home.jsx";
import StaffProfile from "./pages/StaffProfile.jsx";
import BlogIndex from "./pages/BlogIndex.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import DossierBolivar from "./pages/DossierBolivar.jsx";
import BitacoraEntrenamientos from "./pages/BitacoraEntrenamientos.jsx";
import Openbase from "./pages/Openbase.jsx";
import SantosLaguna from "./pages/SantosLaguna.jsx";
import EmelecProyecto from "./pages/EmelecProyecto.jsx";
import AmericaCaliProyecto from "./pages/AmericaCaliProyecto.jsx";
import JuniorProyecto from "./pages/JuniorProyecto.jsx";
import AguilasDoradasProyecto from "./pages/AguilasDoradasProyecto.jsx";
import UniversidadCatolicaProyecto from "./pages/UniversidadCatolicaProyecto.jsx";
import UCProyectoDeportivo2027 from "./pages/UCProyectoDeportivo2027.jsx";
import ManualModelo from "./pages/ManualModelo.jsx";
import Protagonistas from "./pages/ElArteDeSerProtagonistas.jsx";
import ModeloPage from "./pages/ModeloPage.jsx";
import CVPage from "./pages/CVPage.jsx";
import EjerciciosPage from "./pages/EjerciciosPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Seo />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/santos-laguna-proyecto-2026" element={<SantosLaguna />} />
        <Route path="/emelec-proyecto-2026" element={<EmelecProyecto />} />
        <Route path="/america-cali-proyecto-2026" element={<AmericaCaliProyecto />} />
        <Route path="/junior-proyecto-2026" element={<JuniorProyecto />} />
        <Route path="/aguilas-doradas-proyecto-2026" element={<AguilasDoradasProyecto />} />
        <Route path="/universidad-catolica-proyecto-2027" element={<UniversidadCatolicaProyecto />} />
        <Route path="/uc-proyecto-deportivo-2027" element={<UCProyectoDeportivo2027 />} />
        <Route path="/modelo" element={<ModeloPage />} />
        <Route path="/cv" element={<CVPage />} />
        <Route path="/ejercicios" element={<EjerciciosPage />} />
        <Route path="/bitacora" element={<EjerciciosPage />} />
        <Route path="/manual-modelo" element={<ManualModelo />} />
        <Route path="/el-arte-de-ser-protagonistas" element={<Protagonistas />} />
        <Route path="/dossier-bolivar-2025" element={<DossierBolivar />} />
        <Route
          path="/bitacora-entrenamientos-2025"
          element={<BitacoraEntrenamientos />}
        />
        <Route path="/openbase" element={<Openbase />} />
        <Route path="/staff/:slug" element={<StaffProfile />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

