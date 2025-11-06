import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertCircle, CheckCircle2, FileText, GraduationCap, Calendar, DollarSign, MapPinned } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function JETSection() {
  return (
    <section id="jet" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge variant="default" className="mb-4 text-sm">Japan</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">JET Programme</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Japan Exchange and Teaching Programme - Guide for South African applicants
          </p>
        </div>

        <Alert className="mb-8 border-l-4 border-l-accent" data-testid="alert-jet-sa-specific">
          <AlertCircle className="h-5 w-5 text-accent-foreground" />
          <AlertDescription className="text-base">
            <strong className="text-accent-foreground">South Africa-Specific:</strong> South Africans can only apply for the ALT (Assistant Language Teacher) position. Applications must be submitted through the Japanese Embassy in Pretoria by the annual October deadline.
          </AlertDescription>
        </Alert>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card data-testid="card-jet-requirements">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                General Requirements
              </CardTitle>
              <CardDescription>Basic eligibility criteria for all applicants</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Citizenship</p>
                    <p className="text-sm text-muted-foreground">Must be a South African citizen (permanent residents not eligible)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Education</p>
                    <p className="text-sm text-muted-foreground">Bachelor's degree from accredited university</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Position</p>
                    <p className="text-sm text-muted-foreground">ALT (Assistant Language Teacher) only - CIR and SEA positions not available for SA</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Age</p>
                    <p className="text-sm text-muted-foreground">Under 40 years old at time of arrival in Japan</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Japan Residency</p>
                    <p className="text-sm text-muted-foreground">Must not have lived in Japan for 6+ consecutive years since 2016</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Previous JET Participation</p>
                    <p className="text-sm text-muted-foreground">Cannot have participated since 2023 or for more than 6 years total</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Health</p>
                    <p className="text-sm text-muted-foreground">Both mentally and physically healthy</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent" data-testid="card-jet-preferred">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent-foreground">
                <AlertCircle className="w-5 h-5" />
                Preferred Qualifications
              </CardTitle>
              <CardDescription>Not required but strongly recommended</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">Teaching Experience</p>
                    <p className="text-sm text-muted-foreground">Language teaching experience or qualifications</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">TEFL/TESOL Certification</p>
                    <p className="text-sm text-muted-foreground">Teaching certificate or TEFL/TESOL qualification</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">Japanese Language</p>
                    <p className="text-sm text-muted-foreground">Japanese language ability (not required but helpful)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">Interest in Japan</p>
                    <p className="text-sm text-muted-foreground">Demonstrated interest in Japanese education system and culture</p>
                  </div>
                </div>
              </div>
              
              <Alert className="bg-accent/10 border-accent">
                <AlertDescription className="text-sm">
                  <strong>Note:</strong> About 30-40 South Africans join JET each year. Over 800 South Africans have participated since 1997.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12" data-testid="card-jet-timeline">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Application Timeline
            </CardTitle>
            <CardDescription>Annual application cycle for JET Programme</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert className="bg-primary/5 border-primary/20">
                <AlertDescription className="text-sm">
                  <strong>Next Deadline:</strong> October 17, 2025 at 4:00 PM for the 2026 JET Programme
                </AlertDescription>
              </Alert>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Application Period</span>
                  <span className="text-muted-foreground text-right">September - November</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Application Deadline</span>
                  <span className="text-muted-foreground text-right">~Mid-October</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Interview Notifications</span>
                  <span className="text-muted-foreground text-right">Early January</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Interviews</span>
                  <span className="text-muted-foreground text-right">Mid-to-late February</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Results Announced</span>
                  <span className="text-muted-foreground text-right">March onwards</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Placement Notifications</span>
                  <span className="text-muted-foreground text-right">May onwards</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Document Submission</span>
                  <span className="text-muted-foreground text-right">Early June</span>
                </div>
                <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-2">
                  <span className="font-medium">Departures</span>
                  <span className="text-muted-foreground text-right">April, July-August</span>
                </div>
              </div>
              
              <div className="bg-muted/50 p-4 rounded-md mt-4">
                <h4 className="font-semibold mb-2">2026 Departure Dates:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• April 11, 2026 (early placement)</li>
                  <li>• July 25-26, 2026 (Group A - Main arrival)</li>
                  <li>• August 1-2, 2026 (Group B - Main arrival)</li>
                </ul>
              </div>
              
              <Alert className="bg-accent/10 border-accent mt-4">
                <AlertDescription className="text-sm">
                  <strong>Important:</strong> JET runs on a 9-12 month lead time. Missing documents are the most common reason for disqualification. About half of applicants are invited to interview.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-12" data-testid="card-jet-embassy">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPinned className="w-5 h-5" />
              Application Submission (South Africa)
            </CardTitle>
            <CardDescription>Where and how to submit your JET application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="border-l-4 border-l-accent">
              <AlertDescription>
                <strong className="text-accent-foreground">All applications must be couriered (with tracking) or hand-delivered to the Japanese Embassy in Pretoria.</strong> You cannot apply through another country's embassy.
              </AlertDescription>
            </Alert>
            
            <div className="bg-muted/50 p-6 rounded-md">
              <h4 className="font-semibold mb-3">Embassy Address:</h4>
              <address className="not-italic text-sm text-muted-foreground space-y-1">
                <p className="font-medium text-foreground">Embassy of Japan - JET Programme</p>
                <p>259 Baines Street</p>
                <p>Groenkloof</p>
                <p>Pretoria, 0181</p>
                <p>South Africa</p>
              </address>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium">Interview Location:</p>
              <p className="text-sm text-muted-foreground">Interviews are held in South Africa (mid-to-late February). You must interview in South Africa - cannot interview in another country. Attendance is mandatory with no exceptions.</p>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-12" data-testid="card-jet-salary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Salary & Benefits
            </CardTitle>
            <CardDescription>Compensation package for JET Programme participants</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="font-semibold mb-2">Annual Salary</p>
                <p className="text-2xl font-bold text-primary mb-1">~3.36M JPY</p>
                <p className="text-sm text-muted-foreground">~$23,000 USD per year</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Contract Length</p>
                <p className="text-sm text-muted-foreground">1 year contract, renewable up to 5 years total</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Travel Costs</p>
                <p className="text-sm text-muted-foreground">Funded by contracting organization (arrival flight)</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Position Type</p>
                <p className="text-sm text-muted-foreground">ALT in elementary, junior high, or senior high schools</p>
              </div>
              
              <div className="sm:col-span-2">
                <p className="font-semibold mb-2">Work Arrangement</p>
                <p className="text-sm text-muted-foreground">Work as assistant under guidance of Japanese co-teacher (JTE)</p>
              </div>
            </div>
            
            <Alert className="mt-6 bg-destructive/5 border-destructive/20">
              <AlertDescription className="text-sm">
                <strong>Important:</strong> Early withdrawal is strongly discouraged as it causes significant disruption to schools and students. JET expects participants to complete their full contract term.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <div className="mt-12">
          <Accordion type="single" collapsible className="space-y-4" data-testid="accordion-jet-steps">
            <AccordionItem value="step1" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 1: Prepare Your Documents</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Gather all required documents before the October deadline:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>JET Application Form (available online from Japanese Embassy)</li>
                  <li>University transcripts (all courses taken)</li>
                  <li>Proof of South African citizenship (3 copies of passport ID page or ID book)</li>
                  <li>Statement of Purpose/Motivation essay</li>
                  <li>Letters of recommendation (2)</li>
                  <li>Self-assessment medical form</li>
                  <li>Proof of TEFL/TESL certification (if applicable)</li>
                  <li>JLPT certificate (if you have Japanese language proficiency)</li>
                </ul>
                <p className="pt-2"><strong>Note:</strong> Missing documents are a common reason for disqualification. Ensure everything is complete before submission.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step2" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 2: Submit Application to Embassy</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Submit your complete application package to the Japanese Embassy in Pretoria:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Deadline: 4:00 PM on October 17, 2025 (for 2026 programme)</li>
                  <li>Must be couriered with tracking OR hand-delivered</li>
                  <li>Address: 259 Baines Street, Groenkloof, Pretoria, 0181</li>
                  <li>Ensure all forms are complete and signed</li>
                  <li>Keep copies of everything you submit</li>
                </ul>
                <p className="pt-2"><strong>Important:</strong> You cannot apply through another country's embassy, even if you're abroad. Applications must go through the SA Embassy.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step3" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 3: Interview Preparation & Attendance</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>If shortlisted, you'll be invited to interview in South Africa:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Interview notifications sent in early January</li>
                  <li>Interviews held mid-to-late February in South Africa</li>
                  <li>Attendance is mandatory - no exceptions</li>
                  <li>Cannot interview in another country</li>
                  <li>About half of applicants are invited to interview</li>
                  <li>Prepare to discuss your teaching philosophy, interest in Japan, and cultural adaptability</li>
                  <li>May include questions about lesson planning and classroom management</li>
                </ul>
                <p className="pt-2"><strong>Success Rate:</strong> Only top candidates from the interview pool are selected for the programme.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step4" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 4: Await Results & Placement</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Results are announced in March with placement details following:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Results announced from March onwards</li>
                  <li>Status will be either: Shortlisted, Alternate, or Not Selected</li>
                  <li>Shortlisted candidates receive placement notifications from May onwards</li>
                  <li>Alternates may be upgraded between mid-April and early December</li>
                  <li>Placement location, school type, and contracting organization details provided</li>
                </ul>
                <p className="pt-2"><strong>Note:</strong> You cannot choose your placement location. JET will assign you based on need and your application profile.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step5" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 5: Submit Final Documents & Medical</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Successful candidates must submit additional documentation:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Comprehensive health check (physician statement if needed)</li>
                  <li>Criminal background check</li>
                  <li>Additional forms from contracting organization</li>
                  <li>Visa application documents</li>
                  <li>Deadline: Early June for main arrival candidates</li>
                </ul>
                <p className="pt-2"><strong>Important:</strong> Incomplete medical or background checks can result in withdrawal of your offer.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step6" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 6: Departure & Orientation</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Travel to Japan and complete orientation:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Departure dates: April 11, July 25-26, or August 1-2 (2026)</li>
                  <li>Attend multi-day orientation in Tokyo</li>
                  <li>Receive training on teaching, Japanese culture, and living in Japan</li>
                  <li>Meet your contracting organization representatives</li>
                  <li>Travel to your placement location</li>
                  <li>Begin work at your assigned school(s)</li>
                </ul>
                <p className="pt-2"><strong>Remember:</strong> The JET Programme is a cultural exchange programme. You're expected to engage with the local community and represent your country.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
