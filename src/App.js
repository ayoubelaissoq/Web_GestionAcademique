import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
//import Index from "./Pages/Index";
import About1 from "./Pages/About1";
//import About from "./Pages/About";
import Course1 from "./Pages/Course1";
//import Course from "./Pages/Course";
import Contact1 from "./Pages/Contact1";
//import Contact from './Pages/Contact';
//import Footer from "./Pages/Footer";
import FormateurStagaire from './Pages/FormateurStagaire';
import StagaireCourse from './Pages/Stagaire/StagaireCourse';
import StagaireAbssence from './Pages/Stagaire/StagaireAbssence';
import StagaireEvaluation from './Pages/Stagaire/StagaireEvaluation';
import StagaireMessage from './Pages/Stagaire/StagaireMessage';
import StagaireNotes from './Pages/Stagaire/StagaireNotes';
import Stagaire from './Pages/Stagaire/Stagaire';
import Login from './Pages/Login';
import SignUpForma from './Pages/SignUpForma';
import SignUpStagai from './Pages/SignUpStagai';
import Formateur from './Pages/Formateur/Formateur';
import FormateurCourse from './Pages/Formateur/Formateur-Course';
import FormateurCoursUP from './Pages/Formateur/Formateur-coursUP';
import FormateurNote from './Pages/Formateur/Formateur-Notes';
import FormateurEvaluation from './Pages/Formateur/Formateur-Evaluation';
import FormateurEvaluationUP from './Pages/Formateur/Formateur-EvaluationUP';
import FormateurAbssence from './Pages/Formateur/Formateur-Abssence';
import FormateurAbssenceUP from './Pages/Formateur/FormateurAbssenceUP';
import AdminHome from './Pages/Admin/AdminHome';
import AdminRegistrantsStagiaire from './Pages/Admin/AdminRegistrantsStagiaire';
import AdminRegistrantsFormateur from './Pages/Admin/AdminRegistrantsFormateur';
import AdminCourse from './Pages/Admin/AdminCourse';
import AdminAddCourse from './Pages/Admin/AdminAddCourse';
import AdminEvaluation from './Pages/Admin/AdminEvaluation';
import AdminAddEvaluation from './Pages/Admin/AdminAddEvaluation';
import AdminAbssence from './Pages/Admin/AdminAbsence';
import AdminAddAbssence from './Pages/Admin/AdminAddAbsence';
import AdminManagesST from './Pages/Admin/AdminManagesST';
import AdminManagesFR from './Pages/Admin/AdminManagesFR';
import AdminNotes from './Pages/Admin/AdminNotes';
import AdminManagesSTEmploi from './Pages/Admin/AdminManagesSTEmploi';
import AdminManagesFREmploi from './Pages/Admin/AdminManagesFREmploi';

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="About1" element={<About1 />} />
        <Route path="Course1" element={<Course1 />} />
        <Route path="Contact1" element={<Contact1 />} />
        <Route path="FormateurStagaire" element={<FormateurStagaire />} />
        <Route path="SignUpForma" element={<SignUpForma />} />
        <Route path="SignUpStagai" element={<SignUpStagai />} />
        <Route path="Login" element={<Login />} />
        <Route path="Stagaire" element={<Stagaire />} /> 
        <Route path="StagaireCourse" element={<StagaireCourse />} /> 
        <Route path="StagaireNotes" element={<StagaireNotes />} /> 
        <Route path="StagaireAbssence" element={<StagaireAbssence />} />
        <Route path="StagaireEvaluation" element={<StagaireEvaluation />} />
        <Route path="StagaireMessage" element={<StagaireMessage />} />
        <Route path="Formateur" element={<Formateur />} />
        <Route path="FormateurCourse" element={<FormateurCourse/>} />
        <Route path="FormateurCoursUP" element={<FormateurCoursUP/>} />
        <Route path="FormateurNote" element={<FormateurNote/>} />
        <Route path="FormateurEvaluation" element={<FormateurEvaluation/>} />
        <Route path="FormateurEvaluationUP" element={<FormateurEvaluationUP/>} />
        <Route path="FormateurAbssence" element={<FormateurAbssence/>} />
        <Route path="FormateurAbssenceUP" element={<FormateurAbssenceUP/>} />
        <Route path="AdminHome" element={<AdminHome />} />
        <Route path="AdminRegistrantsStagiaire" element={<AdminRegistrantsStagiaire />} />
        <Route path="AdminRegistrantsFormateur" element={<AdminRegistrantsFormateur />} />
        <Route path="AdminCourse" element={<AdminCourse />} />
        <Route path="AdminAddCourse" element={<AdminAddCourse />} />
        <Route path="AdminEvaluation" element={<AdminEvaluation />} />
        <Route path="AdminAddEvaluation" element={<AdminAddEvaluation />} />
        <Route path="AdminAbssence" element={<AdminAbssence />} />
        <Route path="AdminAddAbssence" element={<AdminAddAbssence />} />
        <Route path="AdminManagesST" element={<AdminManagesST />} />
        <Route path="AdminManagesFR" element={<AdminManagesFR />} />
        <Route path="AdminNotes" element={<AdminNotes />} />
        <Route path="AdminManagesSTEmploi" element={<AdminManagesSTEmploi />} />
        <Route path="AdminManagesFREmploi" element={<AdminManagesFREmploi />} />
        {/* <Route path="Index" element={<Index />} /> */}
        {/* <Route path="About" element={<About />} /> */}
        {/* <Route path="Course" element={<Course />} /> */}
        {/* <Route path="Contact" element={<Contact />} /> */}
        {/* <Route path="Footer" element={<Footer />} /> */}
      </Routes>
    </Router>
  );
}

export default App;