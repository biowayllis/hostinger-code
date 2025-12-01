import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Calculator, TrendingUp, AlertTriangle, DollarSign, Shield, CheckCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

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

  // Calculate with security measures
  // Security measures reduce detection time by 70% (from industry average 277 days to ~80 days)
  // Also reduce overall costs through prevention and faster response
  const secureDetectionTime = Math.max(30, Math.round(detectionTime * 0.3));
  const secureDetectionMultiplier = 1 + ((secureDetectionTime - 200) / 200) * 0.25;
  
  const calculateSecureCost = () => {
    const industryMult = industryMultipliers[industry] || 1.0;
    const dataTypeMult = dataTypeMultipliers[dataType] || 1.0;
    
    // With security measures: 65% cost reduction through prevention, faster detection, and better response
    const securityReduction = 0.35;
    const baseCost = records * baseCostPerRecord * industryMult * dataTypeMult * secureDetectionMultiplier;
    return Math.round(baseCost * securityReduction);
  };

  const secureTotalCost = calculateSecureCost();
  const costSavings = totalCost - secureTotalCost;
  const savingsPercentage = Math.round((costSavings / totalCost) * 100);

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

  // Generate cost trend data over 5 years
  const generateCostTrends = () => {
    const years = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];
    const data = [];

    for (let i = 0; i < 5; i++) {
      // Without security: costs increase 15% annually due to growing threats
      const withoutSecurityCost = Math.round(totalCost * Math.pow(1.15, i));
      
      // With security: initial investment + lower breach probability
      // Year 1: higher due to implementation costs
      // Years 2-5: significantly lower due to prevention
      let withSecurityCost;
      if (i === 0) {
        // Year 1: Implementation cost + reduced breach cost
        withSecurityCost = Math.round(secureTotalCost * 1.3);
      } else {
        // Subsequent years: further reduction as security matures
        withSecurityCost = Math.round(secureTotalCost * Math.pow(0.9, i - 1));
      }

      const savings = withoutSecurityCost - withSecurityCost;

      data.push({
        year: years[i],
        withoutSecurity: withoutSecurityCost,
        withSecurity: withSecurityCost,
        savings: savings,
      });
    }

    return data;
  };

  const costTrendData = generateCostTrends();
  const fiveYearSavings = costTrendData.reduce((sum, item) => sum + item.savings, 0);

  // Determine organization size based on records
  const getOrganizationSize = () => {
    if (records < 1000) return "Small Business (< 1,000 records)";
    if (records < 10000) return "Medium Business (1,000 - 10,000 records)";
    if (records < 100000) return "Large Enterprise (10,000 - 100,000 records)";
    return "Very Large Enterprise (> 100,000 records)";
  };

  // Format industry for display
  const getIndustryDisplay = () => {
    const industryMap: Record<string, string> = {
      healthcare: "Healthcare",
      financial: "Financial Services",
      pharmaceutical: "Pharmaceutical",
      technology: "Technology",
      retail: "Retail",
      manufacturing: "Manufacturing",
      education: "Education",
      government: "Government",
    };
    return industryMap[industry] || "Other";
  };

  // Custom tooltip for the chart
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-primary/95 backdrop-blur-sm border border-secondary/30 p-4 rounded-lg shadow-lg">
          <p className="text-primary-foreground font-semibold mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-destructive text-sm">
              Without Security: {formatCurrency(payload[0].value)}
            </p>
            <p className="text-accent text-sm">
              With Security: {formatCurrency(payload[1].value)}
            </p>
            <p className="text-secondary text-sm font-semibold border-t border-border/30 pt-1 mt-1">
              Savings: {formatCurrency(payload[0].value - payload[1].value)}
            </p>
          </div>
        </div>
      );
    }
    return null;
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

      {/* Cost Trend Chart */}
      <div className="mt-12">
        <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-display font-bold text-primary-foreground">
                5-Year Cost Projection
              </h3>
            </div>
            <p className="text-primary-foreground/80 mb-6">
              See how security investments pay off over time. Without proper security, breach costs compound annually as threats evolve. With comprehensive security, costs decrease as your security posture matures.
            </p>
            
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={costTrendData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                  <XAxis 
                    dataKey="year" 
                    stroke="hsl(var(--primary-foreground))"
                    tick={{ fill: 'hsl(var(--primary-foreground))' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--primary-foreground))"
                    tick={{ fill: 'hsl(var(--primary-foreground))' }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    wrapperStyle={{ 
                      paddingTop: '20px',
                      color: 'hsl(var(--primary-foreground))'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="withoutSecurity"
                    stroke="hsl(0 84.2% 60.2%)"
                    strokeWidth={3}
                    name="Without Security"
                    dot={{ fill: 'hsl(0 84.2% 60.2%)', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 8 }}
                    animationDuration={2000}
                  />
                  <Line
                    type="monotone"
                    dataKey="withSecurity"
                    stroke="hsl(var(--accent))"
                    strokeWidth={3}
                    name="With Security"
                    dot={{ fill: 'hsl(var(--accent))', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 8 }}
                    animationDuration={2000}
                    animationBegin={300}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <p className="text-sm text-primary-foreground/70 mb-1">5-Year Total Savings</p>
                <p className="text-2xl font-bold text-accent">{formatCurrency(fiveYearSavings)}</p>
              </div>
              <div className="text-center p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <p className="text-sm text-primary-foreground/70 mb-1">ROI Timeline</p>
                <p className="text-2xl font-bold text-secondary">18-24 months</p>
              </div>
              <div className="text-center p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <p className="text-sm text-primary-foreground/70 mb-1">Break-Even Point</p>
                <p className="text-2xl font-bold text-primary-foreground">Year 2</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-sm text-primary-foreground/80">
                <span className="font-semibold text-primary-foreground">Key Insight:</span> While security investments have upfront costs, they dramatically reduce breach likelihood and impact. Over 5 years, organizations with comprehensive security programs save an average of {formatCurrency(fiveYearSavings)} compared to reactive approaches.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ROI Comparison - With vs Without Security */}
      <div className="mt-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-accent" />
            <h3 className="text-2xl font-display font-bold text-primary-foreground">
              Prevention ROI: Security Investment vs Breach Cost
            </h3>
          </div>
          <p className="text-primary-foreground/90 max-w-3xl mx-auto">
            See how implementing comprehensive security measures dramatically reduces breach costs through faster detection, better prevention, and improved incident response.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Without Security */}
          <Card className="border-destructive/40 bg-primary/40 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <div className="inline-block p-3 bg-destructive/20 rounded-lg mb-3">
                  <AlertTriangle className="w-8 h-8 text-destructive" />
                </div>
                <h4 className="text-xl font-display font-bold text-primary-foreground mb-2">
                  Without Security Measures
                </h4>
                <p className="text-sm text-primary-foreground/70">
                  Reactive approach, slower detection
                </p>
              </div>
              <div className="space-y-4">
                <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                  <p className="text-sm text-primary-foreground/80 mb-1">Estimated Breach Cost</p>
                  <p className="text-3xl font-bold text-destructive">{formatCurrency(totalCost)}</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">✗</span>
                    <span className="text-primary-foreground/80">Avg detection time: {detectionTime} days</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">✗</span>
                    <span className="text-primary-foreground/80">Limited threat visibility</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">✗</span>
                    <span className="text-primary-foreground/80">Manual incident response</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">✗</span>
                    <span className="text-primary-foreground/80">Higher regulatory penalties</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">✗</span>
                    <span className="text-primary-foreground/80">Extended downtime</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* With Security */}
          <Card className="border-accent/40 bg-primary/40 backdrop-blur-sm ring-2 ring-accent/20">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <div className="inline-block p-3 bg-accent/20 rounded-lg mb-3">
                  <Shield className="w-8 h-8 text-accent" />
                </div>
                <h4 className="text-xl font-display font-bold text-primary-foreground mb-2">
                  With Security Measures
                </h4>
                <p className="text-sm text-primary-foreground/70">
                  Proactive defense, rapid response
                </p>
              </div>
              <div className="space-y-4">
                <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20">
                  <p className="text-sm text-primary-foreground/80 mb-1">Estimated Breach Cost</p>
                  <p className="text-3xl font-bold text-accent">{formatCurrency(secureTotalCost)}</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-primary-foreground/80">Avg detection time: {secureDetectionTime} days</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-primary-foreground/80">24/7 monitoring & threat intel</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-primary-foreground/80">Automated incident response</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-primary-foreground/80">Compliance readiness</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-primary-foreground/80">Minimal business disruption</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Savings */}
          <Card className="border-secondary/40 bg-primary/40 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <div className="inline-block p-3 bg-secondary/20 rounded-lg mb-3">
                  <DollarSign className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="text-xl font-display font-bold text-primary-foreground mb-2">
                  Your Potential Savings
                </h4>
                <p className="text-sm text-primary-foreground/70">
                  ROI from security investment
                </p>
              </div>
              <div className="space-y-4">
                <div className="text-center p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                  <p className="text-sm text-primary-foreground/80 mb-1">Cost Savings</p>
                  <p className="text-3xl font-bold text-secondary">{formatCurrency(costSavings)}</p>
                  <p className="text-lg font-semibold text-accent mt-2">{savingsPercentage}% reduction</p>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-secondary/5 rounded border border-secondary/20">
                    <p className="text-xs text-primary-foreground/70 mb-1">Detection Time Improvement</p>
                    <p className="text-lg font-bold text-primary-foreground">
                      {Math.round(((detectionTime - secureDetectionTime) / detectionTime) * 100)}% faster
                    </p>
                  </div>
                  <div className="p-3 bg-secondary/5 rounded border border-secondary/20">
                    <p className="text-xs text-primary-foreground/70 mb-1">Typical Security Investment</p>
                    <p className="text-lg font-bold text-primary-foreground">
                      {formatCurrency(Math.round(secureTotalCost * 0.15))} - {formatCurrency(Math.round(secureTotalCost * 0.25))}
                    </p>
                    <p className="text-xs text-primary-foreground/60 mt-1">Annual program cost estimate</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Measures Included */}
        <Card className="mt-8 border-border bg-primary/40 backdrop-blur-sm">
          <CardContent className="p-6">
            <h4 className="text-lg font-semibold text-primary-foreground mb-4 text-center">
              What's Included in Comprehensive Security Measures
            </h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h5 className="font-semibold text-accent mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Prevention & Detection
                </h5>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>24/7 security monitoring (SOC)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Advanced threat detection (EDR/XDR)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Data loss prevention (DLP)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Vulnerability management</span>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-accent mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Response & Recovery
                </h5>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Incident response plan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Automated containment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Forensic analysis capabilities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Business continuity planning</span>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-accent mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Compliance & Governance
                </h5>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Security policies & procedures</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Employee security training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Regulatory compliance support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Regular security assessments</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 p-6 bg-accent/10 border border-accent/20 rounded-lg">
        <p className="text-sm text-primary-foreground/80 text-center mb-4">
          <span className="font-semibold text-primary-foreground">Note:</span> This calculator provides estimates based on industry research and average costs. Actual breach costs vary significantly based on specific circumstances, response effectiveness, and regulatory environment.
        </p>
        <div className="flex justify-center">
          <Link 
            to="/consultation"
            state={{
              fromCalculator: true,
              calculatorData: {
                estimatedCost: totalCost,
                secureCost: secureTotalCost,
                savings: costSavings,
                savingsPercentage: savingsPercentage,
                industry: getIndustryDisplay(),
                organizationSize: getOrganizationSize(),
                records: records,
                detectionTime: detectionTime,
              }
            }}
          >
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow-accent">
              Get Free Security Assessment
            </Button>
          </Link>
        </div>
        <p className="text-xs text-primary-foreground/60 text-center mt-3">
          We'll provide a personalized risk assessment and security roadmap based on your organization's profile
        </p>
      </div>
    </div>
  );
};

export default BreachCostCalculator;
