'use client';

import { useState } from 'react';

const SEARCH_TABS = ['Buy', 'Rent', 'Sell'] as const;
type SearchTab = (typeof SEARCH_TABS)[number];

const FEATURED_PROPERTIES = [
  {
    id: 1,
    price: '$4,950,000',
    address: '200 Riverside Blvd, Apt 38B',
    city: 'New York, NY 10069',
    beds: 3,
    baths: 3.5,
    sqft: '2,150',
    tag: 'Private Exclusive',
    gradient: 'from-slate-700 to-slate-900',
  },
  {
    id: 2,
    price: '$2,875,000',
    address: '41 Ocean View Terrace',
    city: 'Santa Monica, CA 90402',
    beds: 4,
    baths: 4,
    sqft: '3,420',
    tag: 'Coming Soon',
    gradient: 'from-stone-500 to-stone-700',
  },
  {
    id: 3,
    price: '$1,395,000',
    address: '88 Beacon Street, Unit 12',
    city: 'Boston, MA 02108',
    beds: 2,
    baths: 2,
    sqft: '1,640',
    tag: 'Compass Listing',
    gradient: 'from-zinc-600 to-zinc-800',
  },
  {
    id: 4,
    price: '$3,250,000',
    address: '512 Palm Island Drive',
    city: 'Miami Beach, FL 33139',
    beds: 5,
    baths: 5.5,
    sqft: '4,800',
    tag: 'Private Exclusive',
    gradient: 'from-neutral-600 to-neutral-800',
  },
  {
    id: 5,
    price: '$895,000',
    address: '1720 Connecticut Ave NW',
    city: 'Washington, DC 20009',
    beds: 3,
    baths: 2,
    sqft: '1,950',
    tag: 'Coming Soon',
    gradient: 'from-gray-600 to-gray-800',
  },
  {
    id: 6,
    price: '$6,750,000',
    address: '14 Lily Pond Lane',
    city: 'East Hampton, NY 11937',
    beds: 6,
    baths: 7,
    sqft: '7,200',
    tag: 'Compass Listing',
    gradient: 'from-slate-500 to-slate-700',
  },
];

const NEIGHBORHOODS = [
  {
    name: 'New York City',
    subtitle: 'From Brooklyn lofts to Uptown penthouses',
    gradient: 'from-slate-800 to-slate-600',
  },
  {
    name: 'The Hamptons',
    subtitle: 'Oceanfront estates and charming villages',
    gradient: 'from-sky-900 to-sky-700',
  },
  {
    name: 'South Florida',
    subtitle: 'Waterfront living year-round',
    gradient: 'from-teal-800 to-teal-600',
  },
  {
    name: 'Boston',
    subtitle: 'Historic neighborhoods and brownstones',
    gradient: 'from-red-900 to-red-700',
  },
  {
    name: 'Southern California',
    subtitle: 'Coastal homes and canyon retreats',
    gradient: 'from-amber-800 to-amber-600',
  },
  {
    name: 'DC Region',
    subtitle: 'Capitol Hill to Northern Virginia',
    gradient: 'from-indigo-900 to-indigo-700',
  },
];

const POPULAR_CITIES = [
  'Atlanta',
  'Austin',
  'Baltimore',
  'Boston',
  'Charlotte',
  'Chicago',
  'Dallas',
  'Denver',
  'Houston',
  'Los Angeles',
  'Miami',
  'Minneapolis',
  'Nashville',
  'New York',
  'Orlando',
  'Philadelphia',
  'Phoenix',
  'San Diego',
  'San Francisco',
  'Seattle',
  'Washington DC',
];

function TagBadge(props: { tag: string }) {
  const colorMap: Record<string, string> = {
    'Private Exclusive': 'bg-black text-white',
    'Coming Soon': 'bg-gray-100 text-gray-800 border border-gray-300',
    'Compass Listing': 'bg-white text-gray-800 border border-gray-300',
  };
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${colorMap[props.tag] ?? 'bg-gray-200 text-gray-700'}`}
    >
      {props.tag}
    </span>
  );
}

function PropertyCard(props: (typeof FEATURED_PROPERTIES)[number]) {
  return (
    <div className="group cursor-pointer overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className={`relative h-56 bg-gradient-to-br ${props.gradient}`}>
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <svg className="h-24 w-24 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </svg>
        </div>
        <div className="absolute bottom-3 left-3">
          <TagBadge tag={props.tag} />
        </div>
      </div>
      <div className="p-4">
        <p className="text-xl font-semibold text-gray-900">{props.price}</p>
        <p className="mt-1 text-sm text-gray-700">{props.address}</p>
        <p className="text-sm text-gray-500">{props.city}</p>
        <div className="mt-3 flex gap-4 text-sm text-gray-600">
          <span>
            <span className="font-medium text-gray-900">{props.beds}</span> bd
          </span>
          <span>
            <span className="font-medium text-gray-900">{props.baths}</span> ba
          </span>
          <span>
            <span className="font-medium text-gray-900">{props.sqft}</span> sq ft
          </span>
        </div>
      </div>
    </div>
  );
}

function NeighborhoodCard(props: (typeof NEIGHBORHOODS)[number]) {
  return (
    <div className="group cursor-pointer overflow-hidden rounded-lg">
      <div
        className={`relative h-48 bg-gradient-to-br ${props.gradient} transition-transform duration-300 group-hover:scale-105`}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute right-0 bottom-0 left-0 p-4">
          <p className="text-lg font-semibold text-white">{props.name}</p>
          <p className="mt-0.5 text-sm text-white/80">{props.subtitle}</p>
        </div>
      </div>
    </div>
  );
}

export const CompassHomepage = () => {
  const [activeTab, setActiveTab] = useState<SearchTab>('Buy');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a href="#top" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-black">
                <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">compass</span>
            </a>
            <nav className="hidden items-center gap-6 md:flex">
              {(['Buy', 'Rent', 'Sell'] as const).map((item) => (
                <a
                  key={item}
                  href="#search"
                  className="text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  {item}
                </a>
              ))}
              <div className="group relative">
                <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900">
                  Compass Exclusives
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div className="absolute top-full left-0 z-10 hidden min-w-48 rounded-md border border-gray-100 bg-white py-2 shadow-lg group-hover:block">
                  {['Private Exclusives', 'Coming Soon', 'Compass Listings'].map((item) => (
                    <a
                      key={item}
                      href="#listings"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
              <a
                href="#neighborhoods"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                New Development
              </a>
            </nav>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <a href="#agents" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Find an Agent
            </a>
            <a
              href="#agents"
              className="rounded-full border border-gray-900 px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-900 hover:text-white"
            >
              Join as an Agent
            </a>
          </div>

          <button
            className="rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
            }}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
            {['Buy', 'Rent', 'Sell', 'Compass Exclusives', 'New Development', 'Find an Agent'].map(
              (item) => (
                <a
                  key={item}
                  href="#search"
                  className="block py-2 text-sm font-medium text-gray-700"
                >
                  {item}
                </a>
              ),
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="search"
        className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-700/30 via-transparent to-transparent" />
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-3xl px-4 text-center sm:px-6">
          <h1 className="mb-8 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Find your place
          </h1>

          {/* Search tabs */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex border-b border-gray-200">
              {SEARCH_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                  }}
                  className={`flex-1 py-4 text-sm font-semibold transition-colors ${
                    activeTab === tab
                      ? 'border-b-2 border-black bg-white text-gray-900'
                      : 'bg-white text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <svg
                    className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    aria-label="Search by city, neighborhood, address, school, ZIP, agent, or MLS number"
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                    }}
                    placeholder="City, Neighborhood, Address, School, ZIP, Agent, MLS #"
                    className="w-full rounded-lg border border-gray-200 py-3 pr-4 pl-10 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
                  />
                </div>
                <button className="rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800">
                  Search
                </button>
              </div>
              {activeTab === 'Buy' && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {['Any price', 'Any beds', 'Any home type', 'More filters'].map((filter) => (
                    <button
                      key={filter}
                      className="flex items-center gap-1 rounded-full border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:border-gray-500"
                    >
                      {filter}
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Compass Exclusives Banner */}
      <section className="border-b border-gray-100 bg-gray-50 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
            <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
              Compass Exclusive
            </span>
            <p className="text-sm text-gray-600">
              Access listings not available anywhere else — Private Exclusives, Coming Soon, and
              more.
            </p>
            <a
              href="#listings"
              className="text-sm font-semibold text-gray-900 underline underline-offset-2 hover:no-underline"
            >
              Learn more
            </a>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section id="listings" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Compass Exclusives</h2>
              <p className="mt-1 text-sm text-gray-500">
                Based on listing attributes, location, and prior search activity
              </p>
            </div>
            <a
              href="#listings"
              className="hidden text-sm font-semibold text-gray-900 underline underline-offset-2 hover:no-underline sm:block"
            >
              See all listings
            </a>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
          <div className="mt-6 sm:hidden">
            <a
              href="#listings"
              className="text-sm font-semibold text-gray-900 underline underline-offset-2"
            >
              See all listings
            </a>
          </div>
        </div>
      </section>

      {/* Mortgage CTA */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600">
                <svg
                  className="h-6 w-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get preapproved with Rocket Mortgage</p>
                <p className="text-sm text-gray-500">Preapproval and custom rate in minutes</p>
              </div>
            </div>
            <button className="w-full rounded-lg bg-black px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-gray-800 sm:w-auto">
              See if you qualify
            </button>
          </div>
        </div>
      </section>

      {/* Neighborhood Guides */}
      <section id="neighborhoods" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Explore neighborhoods</h2>
            <p className="mt-1 text-sm text-gray-500">
              Discover your next city with our expert guides
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NEIGHBORHOODS.map((n) => (
              <NeighborhoodCard key={n.name} {...n} />
            ))}
          </div>
        </div>
      </section>

      {/* Concierge Section */}
      <section id="agents" className="bg-gray-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
              Compass Concierge
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Sell faster. Get more.
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Compass Concierge covers the cost of home improvement services — from staging to
              painting to flooring — with zero dollars due until closing.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <button className="w-full rounded-lg bg-white px-8 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100 sm:w-auto">
                Learn about Concierge
              </button>
              <button className="w-full rounded-lg border border-gray-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:border-gray-400 sm:w-auto">
                Find an agent
              </button>
            </div>
            <div className="mt-10 grid grid-cols-3 divide-x divide-gray-800">
              {[
                { value: '$0', label: 'Due until closing' },
                { value: '95%', label: 'Client satisfaction' },
                { value: '30K+', label: 'Homes sold' },
              ].map((stat) => (
                <div key={stat.label} className="px-6">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* City Directory */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Popular cities</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {POPULAR_CITIES.map((city) => (
              <a
                key={city}
                href="#search"
                className="rounded-md border border-gray-200 px-3 py-2 text-center text-sm text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-900"
              >
                {city}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              {
                heading: 'Company',
                links: ['About', 'Team', 'Careers', 'Offices', 'Press'],
              },
              {
                heading: 'Explore',
                links: ['Concierge', 'Academy', 'Luxury', 'New Development', 'Referrals'],
              },
              {
                heading: 'For Agents',
                links: ['Join as an Agent', 'Agent Login', 'Tools', 'Training', 'Agent Academy'],
              },
              {
                heading: 'Resources',
                links: ['Blog', 'Guides', 'Market Reports', 'Help Center', 'Contact'],
              },
            ].map((col) => (
              <div key={col.heading}>
                <h3 className="mb-3 text-xs font-semibold tracking-widest text-gray-500 uppercase">
                  {col.heading}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#top" className="text-sm text-gray-600 hover:text-gray-900">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-gray-200 pt-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-black">
                <svg
                  className="h-4 w-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-sm font-bold text-gray-900">compass</span>
            </div>

            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'Facebook', 'LinkedIn'].map((social) => (
                <a key={social} href="#top" className="text-xs text-gray-500 hover:text-gray-700">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-gray-400">
            © {new Date().getFullYear()} Compass, Inc. Licensed Real Estate Broker. All material
            presented herein is intended for informational purposes only. Equal Housing Opportunity.
          </p>
        </div>
      </footer>
    </div>
  );
};
