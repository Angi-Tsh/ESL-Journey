import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProgramOverview from "@/components/ProgramOverview";
import EPIKSection from "@/components/EPIKSection";
import JETSection from "@/components/JETSection";
import TimelineComparison from "@/components/TimelineComparison";
import DocumentChecklist from "@/components/DocumentChecklist";
import ComparisonTable from "@/components/ComparisonTable";
import Resources from "@/components/Resources";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ProgramOverview />
      <EPIKSection />
      <JETSection />
      <TimelineComparison />
      <DocumentChecklist />
      <div id="comparison">
        <ComparisonTable />
      </div>
      <div id="resources">
        <Resources />
      </div>
      <Footer />
    </div>
  );
}
