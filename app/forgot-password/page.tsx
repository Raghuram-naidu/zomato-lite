import AuthForm from '../components/auth-form';

export default async function ForgotPasswordPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
  const { returnTo } = await searchParams;
  return <AuthForm mode="forgot" returnTo={returnTo} />;
}
