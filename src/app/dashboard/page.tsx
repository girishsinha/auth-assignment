'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/lib/useSession';
import EnableBiometrics from '@/components/EnableBiometrics';
import SignedOutNotice from '@/components/SignedOutNotice';

export default function DashboardPage() {
  const router = useRouter();
  const { state, refresh } = useSession();

  useEffect(() => {
    if (state.status === 'none') router.replace('/login');
  }, [state.status, router]);

  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    router.replace('/login');
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {state.status === 'loading' || state.status === 'none' ? (
          <p className="text-muted" role="status">
            Checking your session…
          </p>
        ) : state.status === 'replaced' ? (
          <SignedOutNotice />
        ) : (
          <>
            <h1 className="text-2xl font-semibold tracking-tight">Welcome, {state.user.surname}</h1>
            <p className="mt-1 text-muted">You are signed in on this device only.</p>

            <dl className="mt-6 divide-y divide-line rounded-lg border border-line bg-white shadow-sm">
              <div className="flex justify-between p-4">
                <dt className="text-muted">Email or phone</dt>
                <dd className="font-medium">{state.user.identifier}</dd>
              </div>
              <div className="flex justify-between p-4">
                <dt className="text-muted">Date of birth</dt>
                <dd className="font-medium">{state.user.dob}</dd>
              </div>
              <div className="flex justify-between p-4">
                <dt className="text-muted">Biometric login</dt>
                <dd className="font-medium">{state.user.hasPasskey ? 'On' : 'Off'}</dd>
              </div>
            </dl>

            <div className="mt-6 rounded-lg border border-line bg-white p-4 shadow-sm">
              <EnableBiometrics hasPasskey={state.user.hasPasskey} onDone={refresh} />
            </div>

            <button onClick={logout} className="mt-6 text-sm font-medium text-brand underline">
              Log out
            </button>
          </>
        )}
      </div>
    </main>
  );
}
