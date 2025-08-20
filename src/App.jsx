import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import CoursesSection from "./components/courses/Courses";

// Components & Pages
import LandingPage from './components/landing/LandingPage';
import AICourses from './pages/courses/AICourses';
import RoboticsCourses from './pages/courses/RoboticsCourses';
import IoTCourses from './pages/courses/IoTCourses';
import CloudCourses from './pages/courses/CloudCourses';
import CoursesPage from './components/courses/CoursesPage';
import AIAssistantButton from './components/common/AIAssistantButton';
import ScrollToTop from './components/common/ScrollToTop';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import HumanoidRobot from './components/products/Humanoid-Robot';
import CoeLab from './components/products/Coe-lab';
import ISparkVTU from './components/ISparkVTU';
import SuccessStories from "./components/SuccessStories";
import CybersecurityCourses from './pages/courses/CyberSecurityCourses';
// ✅ Make sure these components exist or comment them out for now
// import StemLab from './components/products/StemLab';
// import VtuLab from './components/products/VtuLab';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0B] text-white p-8">
          <h1 className="text-2xl text-red-500 mb-4">Something went wrong</h1>
          <pre className="text-sm text-gray-400 overflow-auto">
            {this.state.error?.toString()}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Router>
          <ScrollToTop />
          <Suspense
            fallback={
              <div className="min-h-screen bg-[#0A0A0B] text-white flex items-center justify-center">
                Loading...
              </div>
            }
          >
            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/ai" element={<AICourses />} />
              <Route path="/courses/robotics" element={<RoboticsCourses />} />
              <Route path="/courses/iot" element={<IoTCourses />} />
              <Route path="/courses/cloud" element={<CloudCourses />} />
              <Route path='/courses/cybersecurity' element={<CybersecurityCourses/>} />
              {/* Auth */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Products */}
              <Route path="/products/humanoid-ai-teacher-robot" element={<HumanoidRobot />} />
              <Route path="/products/coe-lab" element={<CoeLab />} />
              {/* Uncomment these if components exist */}
              {/* <Route path="/products/coe-lab/stem" element={<StemLab />} /> */}
              {/* <Route path="/products/coe-lab/vtu" element={<VtuLab />} /> */}

              {/* VTU */}
              <Route path="/ispark-vtu" element={<ISparkVTU />} />
              <Route path="/success-stories" element={<SuccessStories />} />
              <Route path="/coursessection" element={<CoursesSection />} />
            </Routes>

          <AIAssistantButton />
          </Suspense>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
export default App;
