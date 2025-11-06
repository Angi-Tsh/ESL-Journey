import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock } from "lucide-react";

export default function TimelineComparison() {
  return (
    <section id="timeline" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Application Timeline Comparison</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Plan your application with these detailed timelines for both programs
          </p>
        </div>

        <Tabs defaultValue="epik" className="w-full" data-testid="tabs-timeline">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="epik" data-testid="tab-epik-timeline">EPIK Timeline</TabsTrigger>
            <TabsTrigger value="jet" data-testid="tab-jet-timeline">JET Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="epik" data-testid="timeline-epik-content">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-xl">Spring Intake</CardTitle>
                    <Badge variant="secondary">February/March Start</Badge>
                  </div>
                  <CardDescription>For positions starting in late February</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Applications Open</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">August 1</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Submit online application via epik.go.kr</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Rolling Deadline</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">~November</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Apply early for best placement options</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Interviews Begin</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">October</p>
                      </div>
                      <p className="text-sm text-muted-foreground">20-40 minute online video interview</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Document Deadline</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">Mid-January</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Submit apostilled documents by mail</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Orientation</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">~Feb 20</p>
                      </div>
                      <p className="text-sm text-muted-foreground">5-8 day mandatory orientation</p>
                    </div>

                    <div className="relative pl-8">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-accent-foreground"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold text-accent-foreground">Start Teaching</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">~Feb 26</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Begin work at assigned school</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-xl">Fall Intake</CardTitle>
                    <Badge variant="secondary">August/September Start</Badge>
                  </div>
                  <CardDescription>For positions starting in late August</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Applications Open</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">February 1</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Submit online application via epik.go.kr</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Rolling Deadline</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">May-June</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Apply early for best placement options</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Interviews Begin</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">April</p>
                      </div>
                      <p className="text-sm text-muted-foreground">20-40 minute online video interview</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Document Deadline</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">Mid-July</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Submit apostilled documents by mail</p>
                    </div>

                    <div className="relative pl-8 pb-6 border-l-2 border-primary">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold">Orientation</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">~Aug 20</p>
                      </div>
                      <p className="text-sm text-muted-foreground">5-8 day mandatory orientation</p>
                    </div>

                    <div className="relative pl-8">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-accent-foreground"></div>
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-semibold text-accent-foreground">Start Teaching</p>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">~Aug 26</p>
                      </div>
                      <p className="text-sm text-muted-foreground">Begin work at assigned school</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 bg-accent/10 border-accent">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-accent-foreground mb-2">Processing Time for South Africans</p>
                    <p className="text-sm text-muted-foreground">
                      Start SAQA verification and SAPS criminal clearance 2-3 months before application deadline. 
                      DIRCO notarization also takes additional time. Apply to EPIK as early as possible to maximize placement options.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jet" data-testid="timeline-jet-content">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  JET Programme Annual Cycle
                </CardTitle>
                <CardDescription>Complete timeline from application to departure (9-12 month process)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="relative pl-8 pb-6 border-l-2 border-primary">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold">Application Period</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">Sept - Oct</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Application forms available online from Embassy</p>
                  </div>

                  <div className="relative pl-8 pb-6 border-l-2 border-destructive">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-destructive"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold text-destructive">Application Deadline</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">Oct 17, 4:00 PM</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Submit to Embassy in Pretoria (courier or hand-deliver)</p>
                  </div>

                  <div className="relative pl-8 pb-6 border-l-2 border-primary">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold">Interview Notifications</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">Early January</p>
                    </div>
                    <p className="text-sm text-muted-foreground">About half of applicants invited to interview</p>
                  </div>

                  <div className="relative pl-8 pb-6 border-l-2 border-primary">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold">Interviews</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">Mid-to-late Feb</p>
                    </div>
                    <p className="text-sm text-muted-foreground">In-person in South Africa (mandatory attendance)</p>
                  </div>

                  <div className="relative pl-8 pb-6 border-l-2 border-primary">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold">Results Announced</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">March+</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Shortlisted, Alternate, or Not Selected</p>
                  </div>

                  <div className="relative pl-8 pb-6 border-l-2 border-primary">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold">Placement Notifications</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">May+</p>
                    </div>
                    <p className="text-sm text-muted-foreground">School and location assignment details</p>
                  </div>

                  <div className="relative pl-8 pb-6 border-l-2 border-primary">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold">Final Documents Due</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">Early June</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Health check, criminal record, visa docs</p>
                  </div>

                  <div className="relative pl-8">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-accent-foreground"></div>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <p className="font-semibold text-accent-foreground">Departure to Japan</p>
                      <p className="text-sm text-muted-foreground whitespace-nowrap">Apr/Jul/Aug</p>
                    </div>
                    <p className="text-sm text-muted-foreground">2026 dates: April 11, July 25-26, August 1-2</p>
                  </div>
                </div>

                <Card className="mt-6 bg-accent/10 border-accent">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-accent-foreground mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-accent-foreground mb-2">9-12 Month Process</p>
                        <p className="text-sm text-muted-foreground">
                          JET has a longer lead time than EPIK. Missing documents are the most common reason for disqualification. 
                          Ensure all paperwork is complete and submitted on time. You cannot apply through another country's embassy.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
