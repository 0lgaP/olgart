import { useRef } from 'react';

export default function Page() {
  const pricingRef = useRef(null);

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <button type="button" onClick={scrollToPricing}>
        Jump to Pricing
      </button>

      <section style={{ height: '100vh' }}>Hero content</section>

      <section ref={pricingRef} style={{ scrollMarginTop: '80px' }}>
        <h2>Pricing</h2>
        <p>Plan details go here.</p>
      </section>
    </div>
  );
}
