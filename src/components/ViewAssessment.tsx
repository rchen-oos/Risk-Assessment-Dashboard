import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ArrowLeft, Calendar, User, Building2, AlertTriangle, FileText, Shield, TrendingUp, Clock } from "lucide-react";

interface RiskTask {
  id: string;
  description: string;
  category: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Not Started" | "In Progress" | "Under Review" | "Completed";
  assignedDate: string;
  dueDate: string;
  department: string;
  assignedTo: string;
  riskOwner: string;
  reviewers: string[];
  impactArea: string;
  riskDetails: string;
  mitigationPlan: string;
}

interface ViewAssessmentProps {
  task: RiskTask;
  onBack: () => void;
}

export function ViewAssessment({ task, onBack }: ViewAssessmentProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical": return "bg-red-100 text-red-800 border-red-300";
      case "High": return "bg-orange-100 text-orange-800 border-orange-300";
      case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Low": return "bg-green-100 text-green-800 border-green-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800 border-green-300";
      case "In Progress": return "bg-blue-100 text-blue-800 border-blue-300";
      case "Under Review": return "bg-purple-100 text-purple-800 border-purple-300";
      case "Not Started": return "bg-gray-100 text-gray-800 border-gray-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date() && task.status !== "Completed";
  };

  const getDaysRemaining = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysRemaining = getDaysRemaining(task.dueDate);

  // Mock additional data that would typically come from a full assessment record
  const mockAssessmentDetails = {
    likelihood: task.severity === "Critical" ? "Very High" : task.severity === "High" ? "High" : "Medium",
    impact: task.severity === "Critical" ? "Severe" : task.severity === "High" ? "Major" : "Moderate",
    riskScore: task.severity === "Critical" ? 25 : task.severity === "High" ? 16 : task.severity === "Medium" ? 9 : 4,
    currentControls: [
      "Regular compliance audits",
      "Employee awareness training",
      "Documentation and record keeping",
      "Management oversight and reporting"
    ],
    recommendedActions: [
      "Enhance monitoring capabilities",
      "Update relevant policies and procedures",
      "Conduct stakeholder communication",
      "Implement additional technical controls"
    ],
    timeline: [
      { date: task.assignedDate, event: "Risk Assessment Assigned", status: "completed" },
      { date: task.status !== "Not Started" ? new Date(new Date(task.assignedDate).getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : "", event: "Initial Review Completed", status: task.status !== "Not Started" ? "completed" : "pending" },
      { date: task.status === "Under Review" || task.status === "Completed" ? new Date(new Date(task.assignedDate).getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : "", event: "Risk Analysis Submitted", status: task.status === "Under Review" || task.status === "Completed" ? "completed" : "pending" },
      { date: task.dueDate, event: "Final Review Due", status: task.status === "Completed" ? "completed" : "pending" }
    ]
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} className="text-primary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="text-primary border-primary/30">
              <FileText className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              Edit Assessment
            </Button>
          </div>
        </div>

        {/* Assessment Header */}
        <Card className="border-primary/20">
          <CardHeader className="bg-primary/5">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <CardTitle className="text-primary">{task.id}</CardTitle>
                  <Badge variant="outline" className={getSeverityColor(task.severity)}>
                    {task.severity} Risk
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(task.status)}>
                    {task.status}
                  </Badge>
                  {isOverdue(task.dueDate) && (
                    <Badge variant="destructive">Overdue</Badge>
                  )}
                </div>
                <CardDescription className="text-lg">{task.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span className="text-sm">Department</span>
                </div>
                <p className="text-foreground">{task.department}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span className="text-sm">Assigned To</span>
                </div>
                <p className="text-foreground">{task.assignedTo}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Assigned Date</span>
                </div>
                <p className="text-foreground">{new Date(task.assignedDate).toLocaleDateString()}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Due Date</span>
                </div>
                <p className={isOverdue(task.dueDate) ? "text-destructive" : "text-foreground"}>
                  {new Date(task.dueDate).toLocaleDateString()}
                  {!isOverdue(task.dueDate) && task.status !== "Completed" && (
                    <span className="text-sm text-muted-foreground ml-2">
                      ({daysRemaining} days remaining)
                    </span>
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Risk Category</CardDescription>
              <CardTitle className="text-primary">{task.category}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Impact Area</CardDescription>
              <CardTitle className="text-primary">{task.impactArea}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Risk Score</CardDescription>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="text-primary">{mockAssessmentDetails.riskScore}/25</span>
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Risk Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-primary" />
              Risk Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="text-primary">Likelihood</h4>
                <p className="text-muted-foreground">{mockAssessmentDetails.likelihood}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-primary">Potential Impact</h4>
                <p className="text-muted-foreground">{mockAssessmentDetails.impact}</p>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="text-primary">Risk Description</h4>
              <p className="text-muted-foreground leading-relaxed">
                {task.riskDetails}
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="text-primary">Current Controls</h4>
              <ul className="space-y-2">
                {mockAssessmentDetails.currentControls.map((control, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{control}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Mitigation Plan */}
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Mitigation Strategy</CardTitle>
            <CardDescription>Recommended actions and implementation plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-primary">Mitigation Plan</h4>
              <p className="text-muted-foreground leading-relaxed">
                {task.mitigationPlan || "No mitigation plan specified yet."}
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="text-primary">Recommended Actions</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mockAssessmentDetails.recommendedActions.map((action, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-accent/50">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <span className="text-muted-foreground">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assessment Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Assessment Timeline</CardTitle>
            <CardDescription>Key milestones and progress tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAssessmentDetails.timeline.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        item.status === "completed"
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    />
                    {index < mockAssessmentDetails.timeline.length - 1 && (
                      <div className="w-0.5 h-12 bg-gray-300" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-center justify-between">
                      <p className="text-foreground">{item.event}</p>
                      {item.date && (
                        <p className="text-sm text-muted-foreground">
                          {new Date(item.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {item.status === "completed" && (
                      <Badge variant="outline" className="mt-1 bg-green-100 text-green-800 border-green-300 text-xs">
                        Completed
                      </Badge>
                    )}
                    {item.status === "pending" && (
                      <Badge variant="outline" className="mt-1 text-xs">
                        Pending
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Team & Stakeholders */}
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Team & Stakeholders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="text-primary">Risk Owner</h4>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-muted-foreground">{task.riskOwner}</span>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-primary">Assigned Assessor</h4>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-muted-foreground">{task.assignedTo}</span>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-primary">Reviewers</h4>
                {task.reviewers.length > 0 ? (
                  <div className="space-y-2">
                    {task.reviewers.map((reviewer, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-muted-foreground">{reviewer}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No reviewers assigned</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}