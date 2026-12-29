import AuthForm from '../components/auth-form';

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
  const { returnTo } = await searchParams;
  return <AuthForm mode="signup" returnTo={returnTo} />;
}
