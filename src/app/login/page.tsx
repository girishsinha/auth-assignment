import Link from 'next/link';
import AuthCard from '@/components/AuthCard';
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <AuthCard
      title="Log in"
      subtitle="Use your PIN, or Face ID or fingerprint if you have turned it on."
      footer={
        <>
          New here?{' '}
          <Link href="/signup" className="font-medium text-brand underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
