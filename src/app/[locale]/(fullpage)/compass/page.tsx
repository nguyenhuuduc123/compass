import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { CompassHomepage } from '@/components/CompassHomepage';

type CompassPageProps = {
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  title: 'Compass – Find your place',
  description: 'Search homes for sale, rent, and find a real estate agent near you.',
};

export default async function CompassPage(props: CompassPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return <CompassHomepage />;
}
