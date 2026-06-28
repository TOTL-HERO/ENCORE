import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './screens/SignIn';
import PickTop5 from './screens/PickTop5';
import OnboardingSwipe from './screens/OnboardingSwipe';
import TasteProfile from './screens/TasteProfile';
import Discover from './screens/Discover';
import MovieDetail from './screens/MovieDetail';
import Compatibility from './screens/Compatibility';
import Groups from './screens/Groups';
import Suggested from './screens/Suggested';
import Activity from './screens/Activity';
import Profile from './screens/Profile';

function PhoneFrame({ children }) {
  return (
    <div style={{
      width: 390,
      height: 844,
      background: '#0F0F0F',
      borderRadius: 46,
      border: '8px solid #1c1c1e',
      boxShadow: '0 30px 80px rgba(0,0,0,.8)',
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PhoneFrame>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/onboarding/top5" element={<PickTop5 />} />
          <Route path="/onboarding/swipe" element={<OnboardingSwipe />} />
          <Route path="/onboarding/profile" element={<TasteProfile />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/compatibility" element={<Compatibility />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/suggested" element={<Suggested />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PhoneFrame>
    </BrowserRouter>
  );
}
