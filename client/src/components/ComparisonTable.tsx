import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

export default function ComparisonTable() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Side-by-Side Comparison</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Detailed comparison of EPIK and JET programmes for South African applicants
          </p>
        </div>

        <Card data-testid="card-comparison-table">
          <CardHeader>
            <CardTitle>EPIK vs JET: Complete Comparison</CardTitle>
            <CardDescription>All key differences at a glance</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-left py-4 px-4 font-semibold">
                    <Badge variant="default" className="mb-1">EPIK</Badge>
                    <p className="text-xs font-normal text-muted-foreground mt-1">South Korea</p>
                  </th>
                  <th className="text-left py-4 px-4 font-semibold">
                    <Badge variant="default" className="mb-1">JET</Badge>
                    <p className="text-xs font-normal text-muted-foreground mt-1">Japan</p>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">SA Eligibility</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">Yes, with extra docs</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">Yes, ALT only</span>
                    </div>
                  </td>
                </tr>

                <tr className="bg-muted/30 hover-elevate">
                  <td className="py-4 px-4 font-medium">SA-Specific Requirements</td>
                  <td className="py-4 px-4">
                    <p className="text-muted-foreground text-xs leading-relaxed">Proof of English education from Grade 7+, SAQA verification, DIRCO notarization</p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-muted-foreground text-xs leading-relaxed">None beyond standard requirements</p>
                  </td>
                </tr>

                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">TEFL Required?</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">Yes (100-120 hours)</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-muted-foreground">Preferred, not required</span>
                    </div>
                  </td>
                </tr>

                <tr className="bg-muted/30 hover-elevate">
                  <td className="py-4 px-4 font-medium">Age Limit</td>
                  <td className="py-4 px-4 text-muted-foreground">Under 62</td>
                  <td className="py-4 px-4 text-muted-foreground">Under 40</td>
                </tr>

                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">Contract Length</td>
                  <td className="py-4 px-4 text-muted-foreground">1 year (renewable)</td>
                  <td className="py-4 px-4 text-muted-foreground">1 year (renewable to 5 max)</td>
                </tr>

                <tr className="bg-muted/30 hover-elevate">
                  <td className="py-4 px-4 font-medium">Salary</td>
                  <td className="py-4 px-4">
                    <p className="text-muted-foreground">2.0-2.7M KRW/month</p>
                    <p className="text-xs text-muted-foreground">~$1,500-$2,000 USD</p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-muted-foreground">3.36M JPY/year</p>
                    <p className="text-xs text-muted-foreground">~$23,000 USD</p>
                  </td>
                </tr>

                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">Housing</td>
                  <td className="py-4 px-4 text-muted-foreground">Free furnished housing or allowance</td>
                  <td className="py-4 px-4 text-muted-foreground">Varies by placement</td>
                </tr>

                <tr className="bg-muted/30 hover-elevate">
                  <td className="py-4 px-4 font-medium">Application Deadline</td>
                  <td className="py-4 px-4 text-muted-foreground">Rolling (Spring & Fall intakes)</td>
                  <td className="py-4 px-4 text-muted-foreground">Annual (October)</td>
                </tr>

                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">Application Location</td>
                  <td className="py-4 px-4 text-muted-foreground">Online (epik.go.kr)</td>
                  <td className="py-4 px-4 text-muted-foreground">Embassy in Pretoria</td>
                </tr>

                <tr className="bg-muted/30 hover-elevate">
                  <td className="py-4 px-4 font-medium">Interview</td>
                  <td className="py-4 px-4 text-muted-foreground">Online (Zoom/Skype)</td>
                  <td className="py-4 px-4 text-muted-foreground">In-person in SA</td>
                </tr>

                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">Document Processing</td>
                  <td className="py-4 px-4 text-muted-foreground">SAQA + DIRCO (lengthy)</td>
                  <td className="py-4 px-4 text-muted-foreground">Standard verification</td>
                </tr>

                <tr className="bg-muted/30 hover-elevate">
                  <td className="py-4 px-4 font-medium">Application Lead Time</td>
                  <td className="py-4 px-4 text-muted-foreground">4-6 months</td>
                  <td className="py-4 px-4 text-muted-foreground">9-12 months</td>
                </tr>

                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">Start Dates</td>
                  <td className="py-4 px-4 text-muted-foreground">February or August</td>
                  <td className="py-4 px-4 text-muted-foreground">April, July, or August</td>
                </tr>

                <tr className="bg-muted/30 hover-elevate">
                  <td className="py-4 px-4 font-medium">Completion Bonus</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">1 month salary</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-muted-foreground">No</span>
                    </div>
                  </td>
                </tr>

                <tr className="hover-elevate">
                  <td className="py-4 px-4 font-medium">SA Participants</td>
                  <td className="py-4 px-4 text-muted-foreground">Hundreds annually</td>
                  <td className="py-4 px-4 text-muted-foreground">30-40 annually</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <Card className="border-l-4 border-l-primary" data-testid="card-epik-best-for">
            <CardHeader>
              <CardTitle className="text-lg">EPIK Best For:</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Teachers who already have TEFL certification</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Those wanting flexible start dates (Spring or Fall)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Applicants willing to navigate SA-specific documentation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Teachers interested in Korean culture and language</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Those seeking guaranteed housing and completion bonus</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary" data-testid="card-jet-best-for">
            <CardHeader>
              <CardTitle className="text-lg">JET Best For:</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Teachers under 40 years old</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Those without TEFL but with strong teaching interest</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Applicants passionate about Japanese culture</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Those wanting potential 5-year commitment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Teachers seeking prestigious cultural exchange programme</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
