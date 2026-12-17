import { familyStay, photos, property } from './content.ts';

export const seo = {
  url: 'https://basecamp.atbryce.com/',
  title: 'Bryce Resort Vacation Rental with Hot Tub | Basecamp',
  description: 'Stay in Basye, Virginia, near Bryce Resort and Lake Laura. A 4-bedroom vacation rental for 8 with a private hot tub, putting green, and wooded fire pit.',
};

export function getSiteUrl(value = seo.url): URL {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTPS URL without credentials, query parameters, or a fragment.');
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url;
}

// House describes the confirmed accommodation without claiming eligibility for
// Google's VacationRental rich results, which require a partner integration.
export function structuredData(url: URL) {
  const websiteId = `${url.href}#website`;
  const pageId = `${url.href}#webpage`;
  const rentalId = `${url.href}#vacation-rental`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': websiteId,
        url: url.href, name: property.name, alternateName: 'Basecamp at Bryce', inLanguage: 'en-US',
      },
      {
        '@type': 'WebPage', '@id': pageId,
        url: url.href, name: seo.title, description: seo.description, inLanguage: 'en-US',
        isPartOf: { '@id': websiteId }, mainEntity: { '@id': rentalId },
        primaryImageOfPage: { '@type': 'ImageObject', url: new URL('images/social-cover.jpg', url).href },
      },
      {
        '@type': 'House', '@id': rentalId,
        identifier: 'basecamp-at-bryce', accommodationCategory: 'Vacation rental',
        name: property.name, url: url.href, description: familyStay.introduction,
        mainEntityOfPage: { '@id': pageId }, sameAs: [property.bookingUrl],
        address: { '@type': 'PostalAddress', ...property.address },
        image: photos.map(photo => new URL(photo.src, url).href),
        occupancy: { '@type': 'QuantitativeValue', value: property.capacity.guests },
        numberOfBedrooms: property.capacity.bedrooms,
        // Schema.org counts each bathroom as one room, including half baths.
        numberOfBathroomsTotal: property.capacity.fullBathrooms + property.capacity.partialBathrooms,
        numberOfFullBathrooms: property.capacity.fullBathrooms,
        numberOfPartialBathrooms: property.capacity.partialBathrooms,
        bed: [{ '@type': 'BedDetails', typeOfBed: 'King', numberOfBeds: 1 },
          { '@type': 'BedDetails', typeOfBed: 'Queen', numberOfBeds: 3 },
          { '@type': 'BedDetails', typeOfBed: 'Single', numberOfBeds: 1 }],
        amenityFeature: ['Private hot tub', 'Mini putting green', 'Outdoor fire pit', 'Kitchen', 'Wi-Fi', 'Washer and dryer', 'Air conditioning', 'Parking'].map(name => ({
          '@type': 'LocationFeatureSpecification', name, value: true,
        })),
      },
    ],
  };
}
