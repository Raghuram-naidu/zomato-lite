import AuthForm from '../components/auth-form';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
  const { returnTo } = await searchParams;
  return <AuthForm mode="login" returnTo={returnTo} />;
}
