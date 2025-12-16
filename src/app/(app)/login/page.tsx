import { Container } from '@/components/container';
import { LoginForm } from './login-form';

export const metadata = {
  title: 'aisearch · Login',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center">
      <Container size="sm">
        <LoginForm />
      </Container>
    </div>
  );
}
