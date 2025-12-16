import { LoginForm } from './login-form';
import { getCachedSession } from '@/lib/session';
import { redirect } from 'next/navigation';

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
        <LoginForm />
      </div>
    </div>
  );
}
