import React, { Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { lazyWithRetry } from './lib/lazyWithRetry';

import Home from './components/Home';
const Work = lazyWithRetry(() => import('./components/Work'));
const Contact = lazyWithRetry(() => import('./components/Contact'));
const About = lazyWithRetry(() => import('./components/About'));
const Terms = lazyWithRetry(() => import('./components/Terms'));
const Privacy = lazyWithRetry(() => import('./components/Privacy'));
const RefundPolicy = lazyWithRetry(() => import('./components/RefundPolicy'));
const Services = lazyWithRetry(() => import('./pages/Services'));
const ChatWidget = lazyWithRetry(() => import('./components/ChatWidget'));
const NotFound = lazyWithRetry(() => import('./components/NotFound'));
const CaseStudy = lazyWithRetry(() => import('./components/CaseStudy'));
const Footer = lazyWithRetry(() => import('./components/Footer'));
const StyleGuide = lazyWithRetry(() => import('./pages/StyleGuide'));
const Products = lazyWithRetry(() => import('./pages/Products'));
const ProductDetail = lazyWithRetry(() => import('./pages/ProductDetail'));
const Echo = lazyWithRetry(() => import('./pages/Echo'));
const EchoDownload = lazyWithRetry(() => import('./pages/EchoDownload'));
const ServiceDetail = lazyWithRetry(() => import('./pages/ServiceDetail'));
const Internships = lazyWithRetry(() => import('./pages/Internships'));
const InternshipApply = lazyWithRetry(() => import('./pages/InternshipApply'));
const CourseDetail = lazyWithRetry(() => import('./pages/CourseDetail'));
const AdminDashboard = lazyWithRetry(() => import('./pages/admin/AdminDashboard'));

// Standalone Concept Websites
const RealEstateConcept = lazyWithRetry(() => import('./pages/concepts/RealEstateConcept'));
const HealthcareConcept = lazyWithRetry(() => import('./pages/concepts/HealthcareConcept'));
const HotelConcept = lazyWithRetry(() => import('./pages/concepts/HotelConcept'));
const FurnitureConcept = lazyWithRetry(() => import('./pages/concepts/FurnitureConcept'));
const RetailEcommerceConcept = lazyWithRetry(() => import('./pages/concepts/RetailEcommerceConcept'));
const SaasDashboardConcept = lazyWithRetry(() => import('./pages/concepts/SaasDashboardConcept'));
const InexStudio = lazyWithRetry(() => import('./pages/InexStudio'));

interface RouteErrorBoundaryProps {
  children: React.ReactNode;
  resetKey: string;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class RouteErrorBoundary extends React.Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  declare props: Readonly<RouteErrorBoundaryProps>;
  declare state: RouteErrorBoundaryState;
  declare setState: (
    next:
      | RouteErrorBoundaryState
      | Partial<RouteErrorBoundaryState>
      | ((prev: RouteErrorBoundaryState) => Partial<RouteErrorBoundaryState>)
  ) => void;

  constructor(props: RouteErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): RouteErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Unable to load this page.',
    };
  }

  componentDidUpdate(prevProps: RouteErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background text-primary flex items-center justify-center px-6 py-16">
          <div className="max-w-md w-full rounded-2xl border border-border-subtle bg-surface p-6 text-center space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Page Load Interrupted
            </p>
            <h1 className="text-xl font-semibold tracking-[-0.02em] text-primary">
              Could not open this view
            </h1>
            <p className="text-xs text-secondary leading-relaxed">
              {this.state.message || 'A cached page or network drop interrupted loading.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-pill-primary !py-2 !px-5 !min-h-[38px] !text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="btn-pill-secondary !py-2 !px-5 !min-h-[38px] !text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                Go Home
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

import { DelayedRender } from './components/ui/DelayedRender';
import SmoothScroll from './components/SmoothScroll';
import PageTransition from './components/PageTransition';
import Navbar from './components/Navbar';
import MobileActionBar from './components/MobileActionBar';
import { useReveal } from './lib/useReveal';

export default function App() {
  const location = useLocation();
  useReveal();
  const isConceptMode = location.pathname.startsWith('/concepts/');
  const isInexMode = location.pathname.startsWith('/inex');
  const isAdminMode = location.pathname.startsWith('/admin');
  const hideGlobalChrome = isConceptMode || isInexMode || isAdminMode;

  return (
    <>
      {!hideGlobalChrome && <Navbar />}

      <SmoothScroll>
        <main className="relative z-10 bg-background text-primary w-full min-h-screen selection:bg-primary selection:text-background">
          <RouteErrorBoundary resetKey={location.pathname}>
            <Suspense fallback={<div className="min-h-screen bg-background opacity-40 transition-opacity" />}>
            <Routes location={location}>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/about" element={<PageTransition><About /></PageTransition>} />
              <Route path="/studio" element={<Navigate to="/about" replace />} />
              <Route path="/agency" element={<Navigate to="/about" replace />} />
              <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
              <Route path="/services/:slug" element={<PageTransition><ServiceDetail /></PageTransition>} />
              <Route path="/work" element={<PageTransition><Work /></PageTransition>} />
              <Route path="/work/:slug" element={<PageTransition><CaseStudy /></PageTransition>} />
              <Route path="/products" element={<PageTransition><Products /></PageTransition>} />
              <Route path="/products/echo" element={<PageTransition><Echo /></PageTransition>} />
              <Route path="/products/echo/download" element={<PageTransition><EchoDownload /></PageTransition>} />
              <Route path="/echo" element={<PageTransition><Echo /></PageTransition>} />
              <Route path="/download/echo" element={<PageTransition><EchoDownload /></PageTransition>} />
              <Route path="/products/:slug" element={<PageTransition><ProductDetail /></PageTransition>} />
              <Route path="/internships" element={<PageTransition><Internships /></PageTransition>} />
              <Route path="/internships/courses" element={<Navigate to="/internships#tracks" replace />} />
              <Route path="/internships/courses/:slug" element={<PageTransition><CourseDetail /></PageTransition>} />
              <Route path="/courses" element={<Navigate to="/internships#tracks" replace />} />
              <Route path="/courses/:slug" element={<PageTransition><CourseDetail /></PageTransition>} />
              <Route path="/internships/apply" element={<PageTransition><InternshipApply /></PageTransition>} />
              <Route path="/internships/apply/:slug" element={<PageTransition><InternshipApply /></PageTransition>} />
              <Route path="/internships/verify" element={<PageTransition><Internships mode="verify" /></PageTransition>} />
              <Route path="/verify" element={<PageTransition><Internships mode="verify" /></PageTransition>} />
              <Route path="/verify/:certificateId" element={<PageTransition><Internships mode="verify" /></PageTransition>} />
              <Route path="/certificate/:certificateId" element={<PageTransition><Internships mode="verify" /></PageTransition>} />
              <Route path="/certificates/:certificateId" element={<PageTransition><Internships mode="verify" /></PageTransition>} />
              <Route path="/internships.html" element={<Navigate to="/internships" replace />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/*" element={<AdminDashboard />} />
              <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
              <Route path="/terms" element={<PageTransition><Terms /></PageTransition>} />
              <Route path="/privacy" element={<PageTransition><Privacy /></PageTransition>} />
              <Route path="/refund-policy" element={<PageTransition><RefundPolicy /></PageTransition>} />
              <Route path="/style-guide" element={<PageTransition><StyleGuide /></PageTransition>} />

              {/* Standalone Interactive Concept Websites */}
              <Route path="/concepts/real-estate" element={<PageTransition><RealEstateConcept /></PageTransition>} />
              <Route path="/concepts/healthcare" element={<PageTransition><HealthcareConcept /></PageTransition>} />
              <Route path="/concepts/hotel" element={<PageTransition><HotelConcept /></PageTransition>} />
              <Route path="/concepts/furniture" element={<PageTransition><FurnitureConcept /></PageTransition>} />
              <Route path="/concepts/retail-ecommerce" element={<PageTransition><RetailEcommerceConcept /></PageTransition>} />
              <Route path="/concepts/saas-dashboard" element={<PageTransition><SaasDashboardConcept /></PageTransition>} />
              
              {/* Official Creative Partner: INEX Studio / Kolibrie Showcase */}
              <Route path="/inex" element={<PageTransition><InexStudio /></PageTransition>} />
              <Route path="/inex-studio" element={<PageTransition><InexStudio /></PageTransition>} />
              
              {/* Dynamic Placeholders */}
              <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
            </Routes>
            </Suspense>
          </RouteErrorBoundary>
        </main>

        {!hideGlobalChrome && (
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        )}
        
        {!hideGlobalChrome && <MobileActionBar />}

        {!hideGlobalChrome && (
          <DelayedRender delay={1000}>
            <Suspense fallback={null}>
              <ChatWidget />
            </Suspense>
          </DelayedRender>
        )}
      </SmoothScroll>
    </>
  );
}
