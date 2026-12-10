import { PrintButton } from "@/components/cem/PrintButton";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { domains } from "@/data/domains";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Formula sheet",
  description:
    "Every formula, conversion and rule of thumb for the AEE Certified Energy Manager exam on one printable page for your open-book binder.",
  path: "/formulas",
});

const conversions = [
  ["1 kWh", "3,412 Btu"],
  ["1 therm", "100,000 Btu"],
  ["1 MMBtu", "1,000,000 Btu = 10 therms"],
  ["1 hp", "0.746 kW = 2,545 Btu/h"],
  ["1 ton refrigeration", "12,000 Btu/h = 3.517 kW"],
  ["1 boiler hp", "33,475 Btu/h"],
  ["1 footcandle", "1 lm/ft² ≈ 10.76 lux"],
  ["Water", "8.33 lb/gal · cp 1.0 Btu/lb·°F"],
  ["Air (standard)", "0.075 lb/ft³ · cp 0.24 Btu/lb·°F"],
  ["Ice latent heat", "144 Btu/lb"],
  ["Steam latent heat at 212°F", "≈ 970 Btu/lb"],
  ["Hours per year", "8,760"],
];

export default function FormulasPage() {
  return (
    <Container className="py-12 sm:py-16 print:py-0">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          as="h1"
          eyebrow="Open-book binder"
          title="Formula sheet"
          lead="The CEM exam is open book. Print this, check it against your own references and add it to your binder."
        />
        <PrintButton />
      </div>

      <section aria-labelledby="conv" className="mt-12 break-inside-avoid">
        <h2 id="conv" className="text-lg font-semibold">Conversions and constants</h2>
        <dl className="mt-3 grid gap-x-8 sm:grid-cols-2 print:grid-cols-2">
          {conversions.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-line py-1.5 text-sm">
              <dt className="text-muted">{k}</dt>
              <dd className="font-mono">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-10 columns-1 gap-10 lg:columns-2 print:columns-2">
        {domains.map((d) => (
          <section key={d.id} aria-labelledby={`f-${d.id}`} className="mb-8 break-inside-avoid">
            <h2 id={`f-${d.id}`} className="text-base font-semibold">
              {d.number}. {d.title}
            </h2>
            <dl className="mt-2">
              {d.formulas.map((f) => (
                <div key={f.label} className="border-b border-line py-1.5 text-sm">
                  <dt className="text-muted">{f.label}</dt>
                  <dd className="font-mono leading-relaxed">{f.expr}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">{site.name} · study aid, not AEE material</p>
    </Container>
  );
}
