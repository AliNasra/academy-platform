import { useTranslations } from 'next-intl';
import { Text, RichText, NextImage, Field, ImageField } from '@sitecore-content-sdk/nextjs';

type HeroProps = {
  params: { [key: string]: string };
  fields?: {
    Title: Field<string>;
    Text: Field<string>;
    Image: ImageField;
  };
};

const DARK = 'DarkBackground';

export const Default = ({ params, fields }: HeroProps) => {
  const t = useTranslations();   // inside the component, before any early return

  if (!fields) {
    return <section className="hero">Hero: choose a datasource</section>;
  }

  const dark = params?.[DARK] === '1';

  return (
    <section className={dark ? 'hero hero--dark' : 'hero'}>
      <NextImage field={fields.Image} width={1200} height={500} />
      <Text tag="h1" field={fields.Title} />
      <RichText field={fields.Text} />
      <a className="btn" href="/offers">{t('BookNow')}</a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name: fields.Title?.value,
            image: fields.Image?.value?.src,
          }),
        }}
      />
    </section>
  );
};