import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface DocumentItem {
  id: string;
  name: string;
  description: string;
  phase: 'initial' | 'post-interview' | 'final';
  saSpecific?: boolean;
}

const epikDocuments: DocumentItem[] = [
  { id: 'epik-resume', name: 'Resume/CV', description: 'Updated professional resume', phase: 'initial' },
  { id: 'epik-statement', name: 'Personal Statement', description: 'Essay about teaching goals and motivation', phase: 'initial' },
  { id: 'epik-lesson', name: 'Lesson Plan', description: 'Sample lesson plan demonstrating teaching approach', phase: 'initial' },
  { id: 'epik-photo', name: 'Professional Photo', description: 'Passport-style professional photograph', phase: 'initial' },
  { id: 'epik-degree-scan', name: 'Degree Scans', description: 'Unofficial scans of degree (official later)', phase: 'initial' },
  { id: 'epik-english-proof', name: 'Proof of English Education', description: 'Letters from schools confirming English-medium education from Grade 7 onwards', phase: 'initial', saSpecific: true },
  { id: 'epik-diploma', name: 'Diploma (Apostilled)', description: 'Official degree certificate with apostille', phase: 'post-interview' },
  { id: 'epik-transcripts', name: 'Transcripts (Apostilled)', description: 'Official university transcripts with apostille', phase: 'post-interview' },
  { id: 'epik-criminal', name: 'Criminal Background Check', description: 'SAPS criminal clearance, apostilled, <6 months old', phase: 'post-interview', saSpecific: true },
  { id: 'epik-saqa', name: 'SAQA Verification', description: 'SAQA verification of degree from registered SA university', phase: 'post-interview', saSpecific: true },
  { id: 'epik-dirco', name: 'DIRCO Notarization', description: 'DIRCO notarization of criminal clearance and verification', phase: 'post-interview', saSpecific: true },
  { id: 'epik-tefl', name: 'TEFL Certificate', description: '100-120 hour TEFL/TESOL/CELTA certificate (with practicum preferred)', phase: 'post-interview' },
  { id: 'epik-recommendations', name: 'Letters of Recommendation', description: 'Two letters from professional or academic references', phase: 'post-interview' },
  { id: 'epik-health', name: 'Health Check', description: 'Medical examination documentation', phase: 'final' },
  { id: 'epik-passport', name: 'Passport Copies', description: 'Valid passport copies', phase: 'final' },
];

const jetDocuments: DocumentItem[] = [
  { id: 'jet-application', name: 'JET Application Form', description: 'Complete online application form from Embassy', phase: 'initial' },
  { id: 'jet-statement', name: 'Statement of Purpose', description: '2-page double-spaced motivation essay', phase: 'initial' },
  { id: 'jet-transcripts', name: 'University Transcripts', description: 'All courses taken at university', phase: 'initial' },
  { id: 'jet-citizenship', name: 'Proof of SA Citizenship', description: '3 copies of passport ID page or ID book', phase: 'initial' },
  { id: 'jet-recommendations', name: 'Letters of Recommendation', description: 'Two letters from academic or professional references', phase: 'initial' },
  { id: 'jet-medical', name: 'Self-Assessment Medical Form', description: 'Medical history self-assessment', phase: 'initial' },
  { id: 'jet-tefl', name: 'TEFL/TESL Certificate', description: 'If applicable - teaching certification', phase: 'initial' },
  { id: 'jet-jlpt', name: 'JLPT Certificate', description: 'If applicable - Japanese language proficiency', phase: 'initial' },
  { id: 'jet-health', name: 'Comprehensive Health Check', description: 'Full medical examination with physician statement if needed', phase: 'final' },
  { id: 'jet-criminal', name: 'Criminal Background Check', description: 'National criminal clearance', phase: 'final' },
  { id: 'jet-visa', name: 'Visa Application Documents', description: 'Forms and documents for Japanese visa', phase: 'final' },
  { id: 'jet-contracting', name: 'Contracting Organization Forms', description: 'Additional forms from your placement organization', phase: 'final' },
];

export default function DocumentChecklist() {
  const [epikChecked, setEpikChecked] = useState<Set<string>>(new Set());
  const [jetChecked, setJetChecked] = useState<Set<string>>(new Set());

  // Load from localStorage on mount
  useEffect(() => {
    const savedEpik = localStorage.getItem('epik-checklist');
    const savedJet = localStorage.getItem('jet-checklist');
    if (savedEpik) setEpikChecked(new Set(JSON.parse(savedEpik)));
    if (savedJet) setJetChecked(new Set(JSON.parse(savedJet)));
  }, []);

  const toggleEpik = (id: string) => {
    const newSet = new Set(epikChecked);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setEpikChecked(newSet);
    localStorage.setItem('epik-checklist', JSON.stringify(Array.from(newSet)));
  };

  const toggleJet = (id: string) => {
    const newSet = new Set(jetChecked);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setJetChecked(newSet);
    localStorage.setItem('jet-checklist', JSON.stringify(Array.from(newSet)));
  };

  const getPhaseLabel = (phase: string) => {
    switch (phase) {
      case 'initial': return 'Initial Application';
      case 'post-interview': return 'Post-Interview';
      case 'final': return 'Final Submission';
      default: return phase;
    }
  };

  const renderDocumentList = (documents: DocumentItem[], checkedSet: Set<string>, toggleFn: (id: string) => void) => {
    const phases: ('initial' | 'post-interview' | 'final')[] = ['initial', 'post-interview', 'final'];
    
    return phases.map(phase => {
      const phaseDocs = documents.filter(doc => doc.phase === phase);
      if (phaseDocs.length === 0) return null;
      
      const checkedCount = phaseDocs.filter(doc => checkedSet.has(doc.id)).length;
      
      return (
        <div key={phase} className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-lg flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {getPhaseLabel(phase)}
            </h4>
            <Badge variant="secondary" className="text-xs">
              {checkedCount}/{phaseDocs.length}
            </Badge>
          </div>
          
          <div className="space-y-3">
            {phaseDocs.map(doc => (
              <div
                key={doc.id}
                className={`flex items-start gap-3 p-4 rounded-md border hover-elevate transition-all ${
                  checkedSet.has(doc.id) ? 'bg-primary/5 border-primary/20' : 'bg-card'
                }`}
                data-testid={`document-${doc.id}`}
              >
                <Checkbox
                  id={doc.id}
                  checked={checkedSet.has(doc.id)}
                  onCheckedChange={() => toggleFn(doc.id)}
                  className="mt-1"
                  data-testid={`checkbox-${doc.id}`}
                />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={doc.id}
                    className="text-sm font-medium cursor-pointer flex items-center gap-2 flex-wrap"
                  >
                    {doc.name}
                    {doc.saSpecific && (
                      <Badge variant="outline" className="text-xs bg-accent/10 text-accent-foreground border-accent">
                        🇿🇦 SA-Specific
                      </Badge>
                    )}
                    {checkedSet.has(doc.id) && (
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    )}
                  </label>
                  <p className="text-sm text-muted-foreground mt-1">{doc.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    });
  };

  const epikProgress = Math.round((epikChecked.size / epikDocuments.length) * 100);
  const jetProgress = Math.round((jetChecked.size / jetDocuments.length) * 100);

  return (
    <section id="documents" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Document Checklist</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your application documents with our interactive checklist. Progress is saved automatically.
          </p>
        </div>

        <Alert className="mb-8 border-l-4 border-l-accent" data-testid="alert-checklist-note">
          <AlertCircle className="h-5 w-5 text-accent-foreground" />
          <AlertDescription className="text-sm">
            <strong>For South Africans:</strong> Items marked 🇿🇦 require additional SA-specific documentation. 
            Start SAQA and SAPS processes 2-3 months before deadlines.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="epik" className="w-full" data-testid="tabs-checklist">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="epik" data-testid="tab-epik-checklist">
              EPIK Checklist
            </TabsTrigger>
            <TabsTrigger value="jet" data-testid="tab-jet-checklist">
              JET Checklist
            </TabsTrigger>
          </TabsList>

          <TabsContent value="epik" data-testid="checklist-epik-content">
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>EPIK Document Progress</CardTitle>
                  <Badge variant={epikProgress === 100 ? "default" : "secondary"} className="text-sm">
                    {epikChecked.size}/{epikDocuments.length} Complete
                  </Badge>
                </div>
                <CardDescription>
                  <div className="mt-3">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary rounded-full h-2 transition-all duration-300"
                        style={{ width: `${epikProgress}%` }}
                      />
                    </div>
                    <p className="text-xs mt-2">{epikProgress}% Complete</p>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardContent className="pt-6">
                {renderDocumentList(epikDocuments, epikChecked, toggleEpik)}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jet" data-testid="checklist-jet-content">
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>JET Document Progress</CardTitle>
                  <Badge variant={jetProgress === 100 ? "default" : "secondary"} className="text-sm">
                    {jetChecked.size}/{jetDocuments.length} Complete
                  </Badge>
                </div>
                <CardDescription>
                  <div className="mt-3">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary rounded-full h-2 transition-all duration-300"
                        style={{ width: `${jetProgress}%` }}
                      />
                    </div>
                    <p className="text-xs mt-2">{jetProgress}% Complete</p>
                  </div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardContent className="pt-6">
                {renderDocumentList(jetDocuments, jetChecked, toggleJet)}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
