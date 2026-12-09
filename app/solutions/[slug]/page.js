import { notFound } from "next/navigation";
import CtaBand from "../../../src/components/CtaBand/CtaBand.jsx";
import PageTransition from "../../../src/components/PageTransition/PageTransition.jsx";
import { getSolution, solutions } from "../../../src/content/solutions.js";
import pageMetadata from "../../../src/lib/seo/pageMetadata.js";
import DivisionCapabilities from "../../../src/sections/division/DivisionCapabilities.jsx";
import DivisionHero from "../../../src/sections/division/DivisionHero.jsx";
import DivisionIntro from "../../../src/sections/division/DivisionIntro.jsx";
import ErpPartnerships from "../../../src/sections/division/ErpPartnerships.jsx";
import NextDivision from "../../../src/sections/division/NextDivision.jsx";

export const dynamicParams = false;

const erpIndex = [
  { id: "erp", label: "Odoo ERP partnerships" },
  { id: "odoo-scope", label: "Odoo implementation scope" },
  { id: "software-ecosystem", label: "Software ecosystem" },
];

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return pageMetadata({
    title: solution.name,
    description: `${solution.summary} ${solution.overview.paragraphs[0]}`,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  return (
    <PageTransition>
      <div className={`tone-${solution.tone}`}>
        <DivisionHero solution={solution} />
        <DivisionIntro solution={solution} />
        <DivisionCapabilities solution={solution} extraIndex={solution.erp ? erpIndex : []} />
        {solution.erp && <ErpPartnerships />}
        <NextDivision slug={solution.slug} />
      </div>
      <CtaBand />
    </PageTransition>
  );
}
