import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-6 h-6 text-primary" />
              <span className="font-semibold text-lg">Teach in Korea & Japan</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Comprehensive guide for South African teachers applying to EPIK and JET programmes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• EPIK Program Information</p>
              <p>• JET Programme Details</p>
              <p>• Requirements & Timeline</p>
              <p>• Application Process</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Important Note</h4>
            <p className="text-sm text-muted-foreground mb-4">
              This is an informational guide. Always verify current requirements and deadlines with official EPIK and JET websites.
            </p>
            <p className="text-xs text-muted-foreground">
              Updated for 2025/2026 application cycles
            </p>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            Information compiled from official EPIK and JET Programme sources. 
            Not affiliated with EPIK, JET Programme, or any government entity.
          </p>
          <p className="mt-2">
            © 2025 ESL Teaching Guide for South Africans
          </p>
        </div>
      </div>
    </footer>
  );
}
