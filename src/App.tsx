import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toggle";
import PublicLayout from "@/layouts/PublicLayout";
import AdminLayout from "@/layouts/AdminLayout";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Toaster } from "sonner";

// Public Pages
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Roster from "@/pages/Roster";
import Contact from "@/pages/Contact";
import SubmitArtist from "@/pages/SubmitArtist";
import SubmitRelease from "@/pages/SubmitRelease";
import BookArtist from "@/pages/BookArtist";
import Login from "@/pages/Login";
import Blog from "@/app/(blog)/page";
import Events from "@/app/(events)/page";

// Admin Pages
import AdminOverview from "@/pages/admin/Overview";
import AdminPipeline from "@/pages/admin/Pipeline";
import AdminSubmissions from "@/pages/admin/Submissions";
import AdminBooking from "@/pages/admin/Booking";

// Legacy Pages
import Landing from "@/pages/Landing";
import ArtistPortal from "@/pages/ArtistPortal";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="loud-live-theme">
      <AnimatedBackground />
      <Toaster position="top-center" richColors />
      <Router>
        <Routes>
          {/* Public Routes wrapped in Layout */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/roster" element={<Roster />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/submit" element={<SubmitArtist />} />
            <Route path="/submit-release" element={<SubmitRelease />} />
            <Route path="/book" element={<BookArtist />} />
           <Route path="/blog" element={<Blog />} />
           <Route path="/events" element={<Events />} />
          </Route>

          {/* Auth */}
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="pipeline" element={<AdminPipeline />} />
            <Route path="submissions" element={<AdminSubmissions />} />
            <Route path="booking" element={<AdminBooking />} />
            {/* Add other admin routes as needed */}
          </Route>
          
          {/* Legacy Routes */}
          <Route path="/landing" element={<Landing />} />
          <Route path="/portal" element={<ArtistPortal />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <div className="fixed bottom-4 right-4 z-50">
          <ModeToggle />
        </div>
      </Router>
    </ThemeProvider>
  );
}
