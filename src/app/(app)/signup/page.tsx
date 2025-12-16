import { SignupForm } from './signup-form';

export const metadata = {
  title: 'linkpeep · Sign up',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center">
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </div>
  );
}
