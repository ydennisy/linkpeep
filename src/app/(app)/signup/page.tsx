import { Container } from '@/components/container';
import { SignupForm } from './signup-form';

export const metadata = {
  title: 'aisearch · Sign up',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center">
      <Container size="sm">
        <SignupForm />
      </Container>
    </div>
  );
}
