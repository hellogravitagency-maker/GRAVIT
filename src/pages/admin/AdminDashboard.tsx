import React, { useEffect, useState } from 'react';
import SEO from '../../components/SEO';
import AdminShell, { type AdminTab } from '../../components/admin/AdminShell';
import AdminTemplatesView from '../../components/admin/AdminTemplatesView';
import AdminGeneratorView from '../../components/admin/AdminGeneratorView';
import AdminCertificatesView from '../../components/admin/AdminCertificatesView';
import AdminLogin from './AdminLogin';
import { adminApi } from '../../lib/adminApi';
import type { AdminProfile, IssuedCertificateRecord } from '../../lib/certificateTypes';

export default function AdminDashboard() {
  const [checking, setChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('generate');
  const [reissueSource, setReissueSource] = useState<IssuedCertificateRecord | null>(null);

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
        description="GRAVIT certificate issuance and registry."
        path="/admin"
        noindex
      />

      <AdminShell
        admin={admin}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab !== 'generate') {
            setReissueSource(null);
          }
          setActiveTab(tab);
        }}
        onLogout={handleLogout}
      >
        {activeTab === 'generate' && (
          <AdminGeneratorView
            reissueSource={reissueSource}
            onClearReissue={() => setReissueSource(null)}
            onOpenRegistry={() => {
              setReissueSource(null);
              setActiveTab('certificates');
            }}
          />
        )}
        {activeTab === 'certificates' && (
          <AdminCertificatesView
            onReissue={(cert) => {
              setReissueSource(cert);
              setActiveTab('generate');
            }}
            onIssueNew={() => {
              setReissueSource(null);
              setActiveTab('generate');
            }}
          />
        )}
        {activeTab === 'templates' && <AdminTemplatesView />}
      </AdminShell>
    </>
  );
}
