import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { LoginForm } from './login-form';
import { getCachedSession } from '@/lib/session';

export const metadata = {
  title: 'linkpeep · Login',
  robots: { index: false, follow: false },
};

export default async function Page() {
  const session = await getCachedSession();

  if (session) {
    redirect('/app');
  }

  return (
    <div className="flex min-h-svh w-full items-center justify-center">
      <div className="w-full max-w-sm">
        <Suspense fallback={<div>Loading...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
