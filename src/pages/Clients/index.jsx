import SEOHead from '../../components/common/SEOHead';
import PageHero from '../../components/common/PageHero';
import SectionHeader from '../../components/common/SectionHeader';
import CTABanner from '../../components/sections/CTABanner';
import ClientShowcase from '../../components/sections/ClientShowcase';
import { SEO } from '../../constants/seo';
import { SITE_CONFIG } from '../../constants/siteConfig';

// const DynamicIcon = ({ name, size = 20, className = '' }) => {
//   const IconComponent = LucideIcons[name];
//   if (!IconComponent) {
//     return <LucideIcons.HelpCircle size={size} className={className} />;
//   }
//   return <IconComponent size={size} className={className} />;
// };

// const COLOR_MAP = {
//   brand: {
//     bg: 'bg-bg-subtle',
//     text: 'text-accent',
//     border: 'border-border',
//     badge: 'bg-accent-subtle text-accent',
//   },
//   blue: {
//     bg: 'bg-bg-subtle',
//     text: 'text-accent',
//     border: 'border-border',
//     badge: 'bg-accent-subtle text-accent',
//   },
//   red: {
//     bg: 'bg-bg-subtle',
//     text: 'text-accent',
//     border: 'border-border',
//     badge: 'bg-accent-subtle text-accent',
//   },
// };

export default function ClientsPage() {
  // const shouldReduce = useReducedMotion();

  return (
    <>
      <SEOHead {...SEO.clients} />
      <PageHero
        tag="Our Clients"
        title="Powering Progress Across Industries"
        subtitle={`From critical healthcare infrastructure to high-security fintech databases, see how ${SITE_CONFIG.name} delivers stability, security, and performance.`}
        breadcrumbs={[{ label: 'Clients' }]}
      />

      {/* Industry Showcase */}
      <section className="section-padding bg-bg">
        <div className="container-xl">
          <SectionHeader
            tag="Industry Verticals"
            title="Solutions Tailored to Your Sector"
            subtitle="Every industry has unique IT challenges. Explore how we architect, deploy, and manage infrastructure tuned to your compliance, uptime, and growth needs."
          />

          <ClientShowcase />
        </div>
      </section>


      <CTABanner />
    </>
  );
}
