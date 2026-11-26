import Link from 'next/link';
import AuthCard from '@/components/AuthCard';
import SignupForm from '@/components/SignupForm';

export default function SignupPage() {
  return (
    <AuthCard
      title="Create your account"
      subtitle="You will log in with a 6-digit PIN, and can add Face ID or fingerprint afterwards."
      footer={
        <>
          Already registered?{' '}
          <Link href="/login" className="font-medium text-brand underline">
            Log in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthCard>
  );
}
