import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Page from './components/Pages';
import Layout from './components/Layout';
import Navbar from './components/Navigation';

import Home from './pages';
import BeInspired from './pages/BeInspired';
import Inspire from './pages/Inspire';
import Pathways from './pages/Pathways';
import StudentLife from './pages/StudentLife';
import BoardingLife from './pages/BoardingLife';
import JoinUs from './pages/JoinUs';
import Fees from './pages/Fees';
import GetAccess from './pages/GetAccess';
import NotFound from './pages/NotFound';

import History from './components/History';
import Leadership from './components/Leadership';

import TailoredPath from './components/TailoredPathways';
import Stem from './pages/Stem';
import SocialSciences from './pages/SocialSciences';
import ArtsAndSports from './pages/ArtsAndSports';
import Aviation from './pages/Aviation';
import Marine from './pages/Marine';
import AI from './pages/AI';
import Location from './pages/Location';

import Soccer from './components/Soccer';
import Swimming from './components/Swimming';
import BasketBall from './components/BasketBall';
import Golf from './components/Golf';
// import PerformanceArts from './components/PerformanceArts';
import ArtClub from './components/ArtClub';
import ScienceClub from './components/ScienceClub';
import DebateClub from './components/DebateClub';

import DormLife from './components/DormLife';
import DanceLife from './components/DanceLife';
import HealthAndWellness from './components/HealthAndWellness';
import Security from './components/Security';
import StJohnAmbulance from './components/StJohnAmbulance';
import NursingCare from './components/NursingCare'; 
import Chaplaincy from './components/Chaplaincy';

import JoinGrade9 from './components/JoinGrade9';
import JoinGrade10 from './components/JoinGrade10';
import JoinForm2 from './components/JoinForm2';
import JoinForm3 from './components/JoinForm3';
import JoinForm4 from './components/JoinForm4';
import Enquire from './components/Enquire';
import Grade9Fees from './components/Grade9Fees';
import Grade10Fees from './components/Grade10Fees';
import Form2Fees from './components/Form2Fees';
import Form3Fees from './components/Form3Fees';
import Form4Fees from './components/Form4Fees';
import TermsAndConditions from './components/TermsAndConditions'; 

import StudentAccess from './pages/StudentAccess'; 
import StaffAccess from './pages/StaffAccess'; 
import CalendarOfEvents from './pages/Calendar';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Disclaimer from './pages/Disclaimer';
import SiteMap from './pages/SiteMap';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Navbar />
        <Routes>
          <Route path="/" element={<Page title="Home"><Home /></Page>} />
          <Route path="/be-inspired" element={<Page title="Be Inspired"><BeInspired /></Page>} />
          <Route path="/inspire" element={<Page title="Inspire"><Inspire /></Page>} />
          <Route path="/pathways" element={<Page title="Pathways"><Pathways /></Page>} />
          <Route path="/student-life" element={<Page title="Student Life"><StudentLife /></Page>} />
          <Route path="/boarding-life" element={<Page title="Boarding Life"><BoardingLife /></Page>} />
          <Route path="/stem" element={<Page title="STEM"><Stem /></Page>} />
          <Route path="/social-sciences" element={<Page title="Social Sciences"><SocialSciences /></Page>} />
          <Route path="/arts-sports" element={<Page title="Arts & Sports"><ArtsAndSports /></Page>} />
          <Route path="/aviation" element={<Page title="Aviation"><Aviation /></Page>} />
          <Route path="/marine" element={<Page title="Marine"><Marine /></Page>} />
          <Route path="/AI" element={<Page title="Artificial Intelligence"><AI /></Page>} />
          <Route path="/join-us" element={<Page title="Join Us"><JoinUs /></Page>} />
          <Route path="/fees" element={<Page title="Fees"><Fees /></Page>} />
          <Route path="/our-location" element={<Page title="Location"><Location /></Page>} />
          <Route path="/get-access" element={<Page title="Get Access"><GetAccess /></Page>} />
          <Route path="/privacy-policy" element={<Page title="Privacy Policy"><PrivacyPolicy /></Page>} />
          <Route path="/disclaimer" element={<Page title="Disclaimer"><Disclaimer /></Page>} />
          <Route path='/sitemap' element={<Page title="Sitemap"><SiteMap /></Page>}/>

          {/* Inspire Sub-routes */}
          <Route path="/inspire/history" element={<Page title="Our History"><History /></Page>} />
          <Route path="/inspire/leadership" element={<Page title="Leadership"><Leadership /></Page>} />

          {/* Pathways Sub-routes */}
          <Route path="/pathways/tailormade" element={<Page title="Tailored Pathways"><TailoredPath /></Page>} />

          {/* Student Life Sub-routes */}
          <Route path="/student-life/soccer" element={<Page title="Soccer"><Soccer /></Page>} />
          <Route path="/student-life/swimming" element={<Page title="Swimming"><Swimming /></Page>} />
          <Route path="/student-life/basketball" element={<Page title="Basketball"><BasketBall /></Page>} />
          <Route path="/student-life/golf" element={<Page title="Golf"><Golf /></Page>} />
          {/* <Route path="/student-life/performance-arts" element={<Page title="Performance Arts"><PerformanceArts /></Page>} /> */}
          <Route path="/student-life/art-club" element={<Page title="Art Club"><ArtClub /></Page>} />
          <Route path="/student-life/science-club" element={<Page title="Science Club"><ScienceClub /></Page>} />
          <Route path="/student-life/debate-club" element={<Page title="Debate Club"><DebateClub /></Page>} />

          {/* Boarding Life Sub-routes */}
          <Route path="/boarding-life/dorm-life" element={<Page title="Dorm Life"><DormLife /></Page>} />
          <Route path="/boarding-life/dance-life" element={<Page title="Dance Life"><DanceLife /></Page>} />
          <Route path="/boarding-life/health-wellness" element={<Page title="Health & Wellness"><HealthAndWellness /></Page>} />
          <Route path="/boarding-life/security" element={<Page title="Security"><Security /></Page>} />
          <Route path="/boarding-life/st-john-ambulance" element={<Page title="St. John Ambulance"><StJohnAmbulance /></Page>} />
          <Route path="/boarding-life/nursing-care" element={<Page title="Nursing Care"><NursingCare /></Page>} />
          <Route path="/boarding-life/chaplaincy" element={<Page title="Chaplaincy"><Chaplaincy /></Page>} />

          {/* Join Us Sub-routes */}
          <Route path="/join-us/grade-9" element={<Page title="Join Grade 9"><JoinGrade9 /></Page>} />
          <Route path="/join-us/grade-10" element={<Page title="Join Grade 10"><JoinGrade10 /></Page>} />
          <Route path="/join-us/form-2" element={<Page title="Join Form 2"><JoinForm2 /></Page>} />
          <Route path="/join-us/form-3" element={<Page title="Join Form 3"><JoinForm3 /></Page>} />
          <Route path="/join-us/form-4" element={<Page title="Join Form 4"><JoinForm4 /></Page>} />
          <Route path="/join-us/enquire" element={<Page title="Enquire"><Enquire /></Page>} />

          {/* Fees Sub-routes */}
          <Route path="/fees/grade-9" element={<Page title="Grade 9 Fees"><Grade9Fees /></Page>} />
          <Route path="/fees/grade-10" element={<Page title="Grade 10 Fees"><Grade10Fees /></Page>} />
          <Route path="/fees/form-2" element={<Page title="Form 2 Fees"><Form2Fees /></Page>} />
          <Route path="/fees/form-3" element={<Page title="Form 3 Fees"><Form3Fees /></Page>} />
          <Route path="/fees/form-4" element={<Page title="Form 4 Fees"><Form4Fees /></Page>} />
          <Route path="/fees/terms-conditions" element={<Page title="Terms & Conditions"><TermsAndConditions /></Page>} />

          {/* Get Access Sub-items */}
          <Route path="/calendar" element={<Page title="Calendar of Events"><CalendarOfEvents /></Page>} />
          <Route path="/student-access" element={<Page title="Student Access"><StudentAccess /></Page>} />
          <Route path="/staff-access" element={<Page title="Staff Access"><StaffAccess /></Page>} />

          {/* 404 */}
          <Route path="*" element={<Page title="404 Not Found"><NotFound /></Page>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
