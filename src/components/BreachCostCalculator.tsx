import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Calculator, TrendingUp, AlertTriangle, DollarSign } from "lucide-react";

const BreachCostCalculator = () => {
  const [records, setRecords] = useState(10000);
  const [industry, setIndustry] = useState("technology");
  const [detectionTime, setDetectionTime] = useState(200);
  const [dataType, setDataType] = useState("standard");

  // Industry multipliers based on IBM Cost of Data Breach Report
  const industryMultipliers: Record<string, number> = {
    healthcare: 1.1,
    financial: 1.05,
    pharmaceutical: 1.08,
    technology: 0.95,
    retail: 0.92,
    manufacturing: 0.88,
    education: 0.85,
    government: 1.0,
  };

  // Data type multipliers
  const dataTypeMultipliers: Record<string, number> = {
    standard: 1.0,
    pii: 1.15,
    financial: 1.25,
    healthcare: 1.3,
  };

  // Base cost per record (industry average)
  const baseCostPerRecord = 165;

  // Calculate detection time impact (longer detection = higher cost)
  const detectionMultiplier = 1 + ((detectionTime - 200) / 200) * 0.25;

  // Calculate total cost
  const calculateCost = () => {
    const industryMult = industryMultipliers[industry] || 1.0;
    const dataTypeMult = dataTypeMultipliers[dataType] || 1.0;
    
    const totalCost = records * baseCostPerRecord * industryMult * dataTypeMult * detectionMultiplier;
    return Math.round(totalCost);
  };

  const totalCost = calculateCost();
  const costPerRecord = Math.round(totalCost / records);

  // Calculate breakdown
  const directCosts = Math.round(totalCost * 0.35);
  const indirectCosts = Math.round(totalCost * 0.40);
  const regulatoryCosts = Math.round(totalCost * 0.15);
  const reputationalCosts = Math.round(totalCost * 0.10);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  return (
    <div className="w-full">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <Calculator className="w-8 h-8 text-accent" />
          <h3 className="text-2xl font-display font-bold text-primary-foreground">
            Data Breach Cost Calculator
          </h3>
        </div>
        <p className="text-primary-foreground/90 max-w-2xl mx-auto">
          Estimate the potential financial impact of a data breach based on your organization's profile. Based on industry research and the IBM Cost of Data Breach Report.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Controls */}
        <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-3">
              <Label htmlFor="records" className="text-primary-foreground font-semibold">
                Number of Records Potentially Breached
              </Label>
              <Input
                id="records"
                type="number"
                value={records}
                onChange={(e) => setRecords(Math.max(1, parseInt(e.target.value) || 1))}
                className="bg-primary/20 border-border text-primary-foreground"
                min="1"
                max="10000000"
              />
              <p className="text-sm text-primary-foreground/70">
                Current: {formatNumber(records)} records
              </p>
            </div>

            <div className="space-y-3">
              <Label htmlFor="industry" className="text-primary-foreground font-semibold">
                Industry Sector
              </Label>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger id="industry" className="bg-primary/20 border-border text-primary-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="financial">Financial Services</SelectItem>
                  <SelectItem value="pharmaceutical">Pharmaceutical</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="government">Government</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="dataType" className="text-primary-foreground font-semibold">
                Type of Data Compromised
              </Label>
              <Select value={dataType} onValueChange={setDataType}>
                <SelectTrigger id="dataType" className="bg-primary/20 border-border text-primary-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Business Data</SelectItem>
                  <SelectItem value="pii">Personally Identifiable Information (PII)</SelectItem>
                  <SelectItem value="financial">Financial/Payment Data</SelectItem>
                  <SelectItem value="healthcare">Protected Health Information (PHI)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label htmlFor="detection" className="text-primary-foreground font-semibold">
                Detection & Containment Time (Days)
              </Label>
              <Slider
                id="detection"
                value={[detectionTime]}
                onValueChange={(value) => setDetectionTime(value[0])}
                min={30}
                max={365}
                step={10}
                className="py-4"
              />
              <div className="flex justify-between text-sm text-primary-foreground/70">
                <span>30 days</span>
                <span className="font-semibold text-accent">{detectionTime} days</span>
                <span>365 days</span>
              </div>
              <p className="text-xs text-primary-foreground/60">
                Industry average: 277 days
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {/* Total Cost */}
          <Card className="border-accent/40 bg-primary/40 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/20 rounded-lg">
                  <DollarSign className="w-8 h-8 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-primary-foreground/80 mb-1">Estimated Total Breach Cost</p>
                  <p className="text-4xl font-bold text-accent mb-2">{formatCurrency(totalCost)}</p>
                  <p className="text-sm text-primary-foreground/70">
                    {formatCurrency(costPerRecord)} per compromised record
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cost Breakdown */}
          <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-secondary" />
                <h4 className="font-semibold text-primary-foreground">Cost Breakdown</h4>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-primary-foreground/80">Direct Costs (Detection, Response, Legal)</span>
                    <span className="font-semibold text-primary-foreground">{formatCurrency(directCosts)}</span>
                  </div>
                  <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                    <div className="h-full bg-accent" style={{ width: '35%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-primary-foreground/80">Indirect Costs (Downtime, Lost Productivity)</span>
                    <span className="font-semibold text-primary-foreground">{formatCurrency(indirectCosts)}</span>
                  </div>
                  <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: '40%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-primary-foreground/80">Regulatory Fines & Penalties</span>
                    <span className="font-semibold text-primary-foreground">{formatCurrency(regulatoryCosts)}</span>
                  </div>
                  <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                    <div className="h-full bg-accent/70" style={{ width: '15%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-primary-foreground/80">Reputational Damage & Customer Loss</span>
                    <span className="font-semibold text-primary-foreground">{formatCurrency(reputationalCosts)}</span>
                  </div>
                  <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary/70" style={{ width: '10%' }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Risk Factors */}
          <Card className="border-border bg-primary/40 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-accent" />
                <h4 className="font-semibold text-primary-foreground">Key Risk Factors</h4>
              </div>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Detection time significantly impacts total cost - faster detection reduces expenses</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Healthcare and financial sectors face higher regulatory penalties</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Sensitive data types (PHI, financial) increase per-record costs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Costs continue long after initial breach through customer churn and reputation damage</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8 p-6 bg-accent/10 border border-accent/20 rounded-lg">
        <p className="text-sm text-primary-foreground/80 text-center">
          <span className="font-semibold text-primary-foreground">Note:</span> This calculator provides estimates based on industry research and average costs. Actual breach costs vary significantly based on specific circumstances, response effectiveness, and regulatory environment. Contact us for a personalized risk assessment.
        </p>
      </div>
    </div>
  );
};

export default BreachCostCalculator;
