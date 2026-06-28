import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './screens/Splash';
import SignIn from './screens/SignIn';
import OnboardingSwipe from './screens/OnboardingSwipe';
import TasteProfile from './screens/TasteProfile';
import SoloOrTogether from './screens/SoloOrTogether';
import StreamingServices from './screens/StreamingServices';
import Home from './screens/Home';
import Search from './screens/Search';
import MovieDetail from './screens/MovieDetail';
import Compatibility from './screens/Compatibility';
import SyncEmpty from './screens/SyncEmpty';
import SyncGroups from './screens/SyncGroups';
import Profile from './screens/Profile';
import Premium from './screens/Premium';
import Wrapped from './screens/Wrapped';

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
          {/* Splash / auth */}
          <Route path="/" element={<Splash />} />
          <Route path="/signin" element={<SignIn />} />

          {/* Onboarding */}
          <Route path="/onboarding/swipe" element={<OnboardingSwipe />} />
          <Route path="/onboarding/profile" element={<TasteProfile />} />
          <Route path="/onboarding/together" element={<SoloOrTogether />} />
          <Route path="/onboarding/services" element={<StreamingServices />} />

          {/* Main app — Discover tab */}
          <Route path="/discover" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:id" element={<MovieDetail />} />

          {/* Sync tab */}
          <Route path="/sync" element={<SyncEmpty />} />
          <Route path="/sync/groups" element={<SyncGroups />} />
          <Route path="/compatibility" element={<Compatibility />} />

          {/* Profile tab */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/wrapped" element={<Wrapped />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PhoneFrame>
    </BrowserRouter>
  );
}
