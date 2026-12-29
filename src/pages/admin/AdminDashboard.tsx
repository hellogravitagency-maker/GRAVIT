import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SEO from '../../components/SEO';
import AdminShell, { type AdminTab } from '../../components/admin/AdminShell';
import AdminTemplatesView from '../../components/admin/AdminTemplatesView';
import AdminGeneratorView from '../../components/admin/AdminGeneratorView';
import AdminCertificatesView from '../../components/admin/AdminCertificatesView';
import AdminCertificateEditorView, {
  type EditorDraftSeed,
} from '../../components/admin/AdminCertificateEditorView';
import AdminLogin from './AdminLogin';
import { adminApi } from '../../lib/adminApi';
import type { AdminProfile, IssuedCertificateRecord } from '../../lib/certificateTypes';

function parseAdminRoute(pathname: string): { tab: AdminTab; templateId: string | null } {
  const clean = pathname.replace(/\/+$/, '');
  if (clean.startsWith('/admin/editor')) {
    const rest = clean.slice('/admin/editor'.length).replace(/^\/+/, '');
    return { tab: 'editor', templateId: rest ? decodeURIComponent(rest) : null };
  }
  if (clean.startsWith('/admin/templates')) {
    return { tab: 'templates', templateId: null };
  }
  if (clean.startsWith('/admin/registry') || clean.startsWith('/admin/certificates')) {
    return { tab: 'certificates', templateId: null };
  }
  return { tab: 'generate', templateId: null };
}

function tabToPath(tab: AdminTab, templateId?: string | null): string {
  if (tab === 'editor') {
    return templateId ? `/admin/editor/${encodeURIComponent(templateId)}` : '/admin/editor';
  }
  if (tab === 'templates') return '/admin/templates';
  if (tab === 'certificates') return '/admin/registry';
  return '/admin';
}

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [checking, setChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [reissueSource, setReissueSource] = useState<IssuedCertificateRecord | null>(null);
  const [editorDraft, setEditorDraft] = useState<EditorDraftSeed | null>(null);

  const routeState = useMemo(() => parseAdminRoute(location.pathname), [location.pathname]);
  const activeTab = routeState.tab;

  useEffect(() => {
    let cancelled = false;
    adminApi
      .authStatus()
      .then((res) => {
        if (cancelled) return;
        setNeedsSetup(res.needsSetup);
        setAdmin(res.admin);
      })
      .catch(() => {
        if (!cancelled) setAdmin(null);
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogout = async () => {
    await adminApi.logout().catch(() => {});
    setAdmin(null);
  };

  const navigateToTab = (tab: AdminTab, templateId?: string | null) => {
    if (tab !== 'generate') {
      setReissueSource(null);
    }
    if (tab !== 'editor') {
      setEditorDraft(null);
    }
    navigate(tabToPath(tab, templateId));
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-sm text-secondary">
        Loading admin…
      </div>
    );
  }

  if (!admin) {
    return (
      <AdminLogin
        needsSetup={needsSetup}
        onAuthenticated={(loggedAdmin) => {
          setNeedsSetup(false);
          setAdmin(loggedAdmin);
        }}
      />
    );
  }

  return (
    <>
      <SEO
        title="Admin | GRAVIT Certificates"
        description="GRAVIT certificate issuance, template builder, and registry."
        path={location.pathname}
        noindex
      />

      <AdminShell
        admin={admin}
        activeTab={activeTab}
        onSelectTab={(tab) => navigateToTab(tab)}
        onLogout={handleLogout}
      >
        {activeTab === 'generate' && (
          <AdminGeneratorView
            reissueSource={reissueSource}
            onClearReissue={() => setReissueSource(null)}
            onOpenRegistry={() => navigateToTab('certificates')}
            onOpenInEditor={(draft) => {
              setEditorDraft(draft);
              navigateToTab('editor', draft.templateId);
            }}
          />
        )}
        {activeTab === 'certificates' && (
          <AdminCertificatesView
            onReissue={(cert) => {
              setReissueSource(cert);
              navigate('/admin');
            }}
            onIssueNew={() => {
              setReissueSource(null);
              navigate('/admin');
            }}
          />
        )}
        {activeTab === 'templates' && (
          <AdminTemplatesView
            onOpenFullEditor={(templateId) => {
              setEditorDraft(null);
              navigateToTab('editor', templateId);
            }}
          />
        )}
        {activeTab === 'editor' && (
          <AdminCertificateEditorView
            initialTemplateId={routeState.templateId}
            initialDraft={editorDraft}
            onOpenRegistry={() => navigateToTab('certificates')}
          />
        )}
      </AdminShell>
    </>
  );
}
