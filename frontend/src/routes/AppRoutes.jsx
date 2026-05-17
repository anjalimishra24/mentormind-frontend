import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import ChatPage from "../pages/ChatPage";
import AnalyticsPage from "../pages/AnalyticsPage";
import SettingsPage from "../pages/SettingsPage";
import RuntimeIntelligence from "../pages/RuntimeIntelligence";



function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/signup" element={<SignupPage />} />

        <Route path="/chat" element={<ChatPage />} />

        <Route path="/analytics" element={<AnalyticsPage />} />

        <Route path="/runtime" element={<RuntimeIntelligence />} />

        <Route path="/settings" element={<SettingsPage />} />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;