import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, MapPin, Users } from "lucide-react";

export default function ProgramOverview() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Program Comparison</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quick overview of both programs to help you make an informed decision
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="hover-elevate" data-testid="card-epik-overview">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <CardTitle className="text-2xl">EPIK Program</CardTitle>
                <Badge variant="default" className="text-xs">South Korea</Badge>
              </div>
              <CardDescription>English Program in Korea</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-sm text-muted-foreground">Public schools across South Korea</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Salary</p>
                  <p className="text-sm text-muted-foreground">2.0 - 2.7M KRW/month (~$1,500-$2,000)</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Application Timeline</p>
                  <p className="text-sm text-muted-foreground">Rolling admissions, Spring & Fall intakes</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Contract</p>
                  <p className="text-sm text-muted-foreground">1 year (renewable)</p>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-sm font-medium text-accent-foreground mb-2">🇿🇦 South Africa Eligibility</p>
                <p className="text-sm text-muted-foreground">
                  South Africans eligible with additional documentation requirements
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover-elevate" data-testid="card-jet-overview">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <CardTitle className="text-2xl">JET Programme</CardTitle>
                <Badge variant="default" className="text-xs">Japan</Badge>
              </div>
              <CardDescription>Japan Exchange and Teaching Programme</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-sm text-muted-foreground">Schools throughout Japan</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Salary</p>
                  <p className="text-sm text-muted-foreground">~3.36M JPY/year (~$23,000 USD)</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Application Timeline</p>
                  <p className="text-sm text-muted-foreground">Annual cycle, October deadline</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Contract</p>
                  <p className="text-sm text-muted-foreground">1 year (renewable up to 5 years)</p>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-sm font-medium text-accent-foreground mb-2">🇿🇦 South Africa Eligibility</p>
                <p className="text-sm text-muted-foreground">
                  ALT position only, application through Embassy in Pretoria
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
