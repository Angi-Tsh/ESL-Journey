import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, FileText, Users, Mail, Globe } from "lucide-react";

export default function Resources() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Resources & Support</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Official links, agencies, and communities to help with your application
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card data-testid="card-epik-resources">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                EPIK Resources
              </CardTitle>
              <CardDescription>Official websites and recruitment agencies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-3 text-sm">Official EPIK</h4>
                <div className="space-y-2">
                  <a 
                    href="http://www.epik.go.kr" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline group"
                    data-testid="link-epik-website"
                  >
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    <span>www.epik.go.kr</span>
                  </a>
                  <a 
                    href="mailto:epik@korea.kr" 
                    className="flex items-center gap-2 text-sm text-primary hover:underline group"
                    data-testid="link-epik-email"
                  >
                    <Mail className="w-4 h-4" />
                    <span>epik@korea.kr</span>
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-sm">Recruitment Agencies</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Korvia Consulting</p>
                  <p>• Korean Horizons</p>
                  <p>• TEFL Careers Korea</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-sm">South Africa Resources</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• SAQA: <span className="text-primary">www.saqa.org.za</span></p>
                  <p>• DIRCO: <span className="text-primary">www.dirco.gov.za</span></p>
                  <p>• SAPS Criminal Clearance</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-jet-resources">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                JET Resources
              </CardTitle>
              <CardDescription>Official websites and support networks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-3 text-sm">Official JET</h4>
                <div className="space-y-2">
                  <a 
                    href="https://jetprogramme.org" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline group"
                    data-testid="link-jet-website"
                  >
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    <span>jetprogramme.org</span>
                  </a>
                  <a 
                    href="https://www.za.emb-japan.go.jp" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline group"
                    data-testid="link-japan-embassy"
                  >
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    <span>Japanese Embassy South Africa</span>
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-sm">Alumni Network</h4>
                <div className="space-y-2">
                  <a 
                    href="https://jetaasa.co.za" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline group"
                    data-testid="link-jetaa"
                  >
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    <span>JETAA South Africa</span>
                  </a>
                  <p className="text-sm text-muted-foreground">Connect with over 800 SA JET alumni</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-sm">Embassy Contact</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>259 Baines Street</p>
                  <p>Groenkloof, Pretoria 0181</p>
                  <p className="pt-1">For JET Programme inquiries</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover-elevate" data-testid="card-tefl-courses">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="w-5 h-5" />
                TEFL Courses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Get certified with accredited TEFL/TESOL courses. Look for programs with 20+ hours in-person practicum for EPIK.
              </p>
              <p className="text-xs text-muted-foreground">
                Popular providers: International TEFL Academy, The TEFL Academy, i-to-i TEFL
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-communities">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="w-5 h-5" />
                Online Communities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Join Facebook groups and forums for current and prospective EPIK/JET teachers to get advice and support.
              </p>
              <p className="text-xs text-muted-foreground">
                Search for: "EPIK Teachers", "JET Programme", "Teaching in Korea/Japan"
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-important-tips">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="w-5 h-5" />
                Important Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Start document preparation 2-3 months early</li>
                <li>• Apply early for better placements (EPIK)</li>
                <li>• Keep copies of all documents</li>
                <li>• Join online communities for support</li>
                <li>• Budget for apostille fees</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
