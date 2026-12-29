import ReviewForm from '../../components/review-form';

type PageProps = { params: Promise<{ restaurantId: string }> };

export default async function Page({ params }: PageProps) {
  const { restaurantId } = await params;
  return <ReviewForm restaurantId={restaurantId} />;
}
