import { useEffect, useState } from 'react';

export interface EchoReleaseInfo {
  versionCode: number;
  versionName: string;
  releaseTitle: string;
  releaseNotes: string;
  downloadUrl: string;
  fileName: string;
  apkSize: number;
  sha256: string;
  mandatory: boolean;
  publishedAt: string;
}

export const DEFAULT_ECHO_RELEASE: EchoReleaseInfo = {
  versionCode: 18,
  versionName: '2.6.6',
  releaseTitle: 'echo v2.6.6 - Taste Blend Sharing, Telemetry & UI Polish',
  releaseNotes:
    '• Added App Links & fast Taste Blend / playlist slug sharing with instant deep-link resolution\n' +
    '• Polished Onboarding, Search, Identify Song, Sound Capsule, Library, and Profile shortcut sheets\n' +
    '• Improved artist image caching and resolution across search and onboarding\n' +
    '• Added optional listening telemetry with a Privacy toggle in Settings\n' +
    '• Trimmed unused font assets for a lighter, faster app install',
  downloadUrl: '/downloads/echo.apk',
  fileName: 'echo-v2.6.6.apk',
  apkSize: 6464948,
  sha256: '5af40151a952a055120bb25141f96ed8825171ada4c3a0fbee49f5897fcf3e8d',
  mandatory: false,
  publishedAt: '2026-12-01T12:17:00Z',
};

export function formatApkSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '6.2 MB';
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function parseReleaseNotes(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);
}

/**
 * Fetches `/downloads/version.json` with `no-store` so updating the hosted APK
 * and manifest immediately updates the website version, checksum, and release notes.
 */
export function useEchoRelease(): EchoReleaseInfo {
  const [release, setRelease] = useState<EchoReleaseInfo>(DEFAULT_ECHO_RELEASE);

  useEffect(() => {
    let active = true;
    fetch(`/downloads/version.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || typeof data.versionName !== 'string') return;
        const safeUrl =
          typeof data.downloadUrl === 'string' && data.downloadUrl.startsWith('/')
            ? data.downloadUrl
            : '/downloads/echo.apk';
        setRelease({
          ...DEFAULT_ECHO_RELEASE,
          ...data,
          downloadUrl: safeUrl,
          fileName:
            typeof data.fileName === 'string' && data.fileName.endsWith('.apk')
              ? data.fileName
              : `echo-v${data.versionName}.apk`,
        });
      })
      .catch(() => {
        // Keep verified bundled default if offline or unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  return release;
}
