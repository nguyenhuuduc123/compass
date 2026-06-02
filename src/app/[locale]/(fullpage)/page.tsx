import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { CompassHomepage } from '@/components/CompassHomepage';

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  title: 'Project Of Me - Real Estate',
  description: 'Search homes for sale, homes for rent, and real estate agents near you.',
};

export default async function HomePage(props: HomePageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return <CompassHomepage />;
}
