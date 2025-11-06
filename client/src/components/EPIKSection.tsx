import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertCircle, CheckCircle2, FileText, GraduationCap, Calendar, DollarSign } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function EPIKSection() {
  return (
    <section id="epik" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge variant="default" className="mb-4 text-sm">South Korea</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">EPIK Program</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            English Program in Korea - Complete guide for South African applicants
          </p>
        </div>

        <Alert className="mb-8 border-l-4 border-l-accent" data-testid="alert-sa-specific">
          <AlertCircle className="h-5 w-5 text-accent-foreground" />
          <AlertDescription className="text-base">
            <strong className="text-accent-foreground">South Africa-Specific Requirements:</strong> EPIK accepts South Africans but requires proof of English-medium education from Grade 7 through university, plus SAQA verification and DIRCO notarization.
          </AlertDescription>
        </Alert>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card data-testid="card-epik-requirements">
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
                    <p className="text-sm text-muted-foreground">Must be from USA, Canada, UK, Ireland, Australia, New Zealand, or South Africa</p>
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
                    <p className="font-medium">Teaching Qualification</p>
                    <p className="text-sm text-muted-foreground">100-120 hour TEFL/TESOL/CELTA certificate OR teaching license OR education degree</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Criminal Record</p>
                    <p className="text-sm text-muted-foreground">Clean background check, apostilled, issued within 6 months</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Age</p>
                    <p className="text-sm text-muted-foreground">Under 62 years old (applicants over 45 may face difficulties)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Health</p>
                    <p className="text-sm text-muted-foreground">Good physical and mental health</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-accent" data-testid="card-epik-sa-requirements">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent-foreground">
                <AlertCircle className="w-5 h-5" />
                South Africa-Specific Requirements
              </CardTitle>
              <CardDescription>Additional documentation for South African applicants</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">Proof of English-Medium Education</p>
                    <p className="text-sm text-muted-foreground">Letters from schools confirming education from Grade 7 through university was conducted in English</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">SAQA Verification</p>
                    <p className="text-sm text-muted-foreground">Qualifications verified by SAQA to confirm degree is from registered SA university</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">SAPS Criminal Clearance</p>
                    <p className="text-sm text-muted-foreground">Criminal clearance through SAPS in Pretoria (via local SAPS)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-accent-foreground">DIRCO Notarization</p>
                    <p className="text-sm text-muted-foreground">Department of International Relations notarizes both criminal clearance and verification letter</p>
                  </div>
                </div>
              </div>
              
              <Alert className="bg-accent/10 border-accent">
                <AlertDescription className="text-sm">
                  <strong>Processing Time:</strong> The SA-specific documentation process can take considerable time. Start early and plan accordingly!
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-12" data-testid="card-epik-timeline">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Application Timeline
            </CardTitle>
            <CardDescription>EPIK operates on rolling admissions with two annual intakes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Badge variant="secondary">Spring Intake</Badge>
                  February/March Start
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Applications Open</span>
                    <span className="text-muted-foreground">August 1</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Deadline</span>
                    <span className="text-muted-foreground">Rolling (closes ~November)</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Interviews Begin</span>
                    <span className="text-muted-foreground">October</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Document Deadline</span>
                    <span className="text-muted-foreground">Mid-January</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Orientation</span>
                    <span className="text-muted-foreground">~February 20</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Start Date</span>
                    <span className="text-muted-foreground">~February 26</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Badge variant="secondary">Fall Intake</Badge>
                  August/September Start
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Applications Open</span>
                    <span className="text-muted-foreground">February 1</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Deadline</span>
                    <span className="text-muted-foreground">Rolling (closes May-June)</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Interviews Begin</span>
                    <span className="text-muted-foreground">April</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Document Deadline</span>
                    <span className="text-muted-foreground">Mid-July</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Orientation</span>
                    <span className="text-muted-foreground">~August 20</span>
                  </div>
                  <div className="flex justify-between items-start border-l-2 border-primary pl-4 py-1">
                    <span className="font-medium">Start Date</span>
                    <span className="text-muted-foreground">~August 26</span>
                  </div>
                </div>
              </div>
            </div>
            
            <Alert className="mt-6 bg-primary/5 border-primary/20">
              <AlertDescription className="text-sm">
                <strong>Pro Tip:</strong> Apply EARLY! EPIK operates on first-come, first-served basis. Earlier applications have significantly better chances for preferred placements like Seoul or Busan.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <Card data-testid="card-epik-salary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Salary & Benefits
            </CardTitle>
            <CardDescription>Compensation package for EPIK teachers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="font-semibold mb-2">Monthly Salary</p>
                <p className="text-2xl font-bold text-primary mb-1">2.0 - 2.7M KRW</p>
                <p className="text-sm text-muted-foreground">~$1,500 - $2,000 USD</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Housing</p>
                <p className="text-sm text-muted-foreground">Free furnished housing or housing allowance provided</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Airfare</p>
                <p className="text-sm text-muted-foreground">Settling-in allowance + end-of-contract flight reimbursement</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Health Insurance</p>
                <p className="text-sm text-muted-foreground">50/50 split with employer + national pension</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Vacation</p>
                <p className="text-sm text-muted-foreground">18-20 days paid vacation + 11 national holidays</p>
              </div>
              
              <div>
                <p className="font-semibold mb-2">Completion Bonus</p>
                <p className="text-sm text-muted-foreground">1 month salary (2.1M+ KRW) upon contract completion</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12">
          <Accordion type="single" collapsible className="space-y-4" data-testid="accordion-epik-steps">
            <AccordionItem value="step1" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 1: Prepare Your Documents</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Start gathering all required documents early. For South Africans, this includes:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Bachelor's degree certificate and transcripts</li>
                  <li>TEFL/TESOL/CELTA certificate (100-120 hours with practicum preferred)</li>
                  <li>Letters confirming English-medium education from Grade 7 onwards</li>
                  <li>SAQA verification of your degree</li>
                  <li>SAPS criminal background check</li>
                  <li>DIRCO notarization of documents</li>
                  <li>Passport copies</li>
                  <li>Professional photo</li>
                  <li>Resume/CV</li>
                </ul>
                <p className="pt-2"><strong>Timeline:</strong> Start 2-3 months before application deadline due to SAQA and DIRCO processing times.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step2" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 2: Submit Online Application</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Apply through the official EPIK website (<a href="http://www.epik.go.kr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">epik.go.kr</a>) or through a recruiter/agency.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Complete the online application form</li>
                  <li>Upload your resume, personal statement, and lesson plan</li>
                  <li>Provide professional photo and degree scans (unofficial OK initially)</li>
                  <li>List your placement preferences (Seoul, Busan, etc.)</li>
                </ul>
                <p className="pt-2"><strong>Note:</strong> Applications are reviewed on a rolling basis - apply early for best placement opportunities!</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step3" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 3: Interview Process</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>If your application is successful, you'll be invited to a video interview (Zoom/Skype).</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Interview is typically 20-40 minutes long</li>
                  <li>Be prepared to discuss your teaching philosophy and experience</li>
                  <li>May include a short teaching demonstration</li>
                  <li>Questions about adapting to Korean culture</li>
                  <li>Dress professionally despite being online</li>
                </ul>
                <p className="pt-2"><strong>Timeline:</strong> Interviews begin in October (Spring) or April (Fall)</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step4" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 4: Submit Apostilled Documents</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>After passing the interview, you must mail all official, apostilled documents:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Diploma and transcripts (apostilled)</li>
                  <li>Criminal background check (national level, less than 6 months old, apostilled)</li>
                  <li>Letters of recommendation (2)</li>
                  <li>Proof of English-medium education (SA-specific)</li>
                  <li>SAQA verification letter</li>
                  <li>Health check documentation</li>
                </ul>
                <p className="pt-2"><strong>Deadline:</strong> Mid-January (Spring intake) or Mid-July (Fall intake)</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step5" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 5: Placement & Visa Application</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Once your documents are verified, you'll receive your school placement.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Receive placement notification with school details</li>
                  <li>School will send you visa invitation documents</li>
                  <li>Apply for E-2 visa at Korean consulate in South Africa</li>
                  <li>Visa processing typically takes 5-10 business days</li>
                  <li>Book your flight for arrival before orientation</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="step6" className="bg-card border rounded-md px-6">
              <AccordionTrigger className="hover:no-underline">
                <span className="font-semibold text-left">Step 6: Arrival & Orientation</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground space-y-2 pt-2 pb-4">
                <p>Attend mandatory EPIK orientation before starting work.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>5-8 day orientation (unpaid but food/housing provided)</li>
                  <li>Training on Korean culture, teaching methods, and living in Korea</li>
                  <li>Meet other EPIK teachers</li>
                  <li>Receive important administrative information</li>
                  <li>Start teaching the following week</li>
                </ul>
                <p className="pt-2"><strong>Orientation Dates:</strong> ~February 20 (Spring) or ~August 20 (Fall)</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
