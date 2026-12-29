import RestaurantPage from '../../components/restaurant-page';

type PageProps = { params: Promise<{ id: string }> };

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <RestaurantPage restaurantId={id} />;
}
