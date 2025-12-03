import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./components/ui/table";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { AlertTriangle, CheckCircle2, Clock, Search, Filter } from "lucide-react";
import { NewAssessmentForm, NewAssessment } from "./components/NewAssessmentForm";
import { ViewAssessment } from "./components/ViewAssessment";
import { toast } from "sonner@2.0.3";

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

const mockTasks: RiskTask[] = [
  {
    id: "RA-2024-001",
    description: "Data Privacy Compliance Assessment",
    category: "Compliance",
    severity: "Critical",
    status: "In Progress",
    assignedDate: "2024-11-15",
    dueDate: "2024-11-30",
    department: "IT Security",
    assignedTo: "Sarah Johnson",
    riskOwner: "Michael Chen",
    reviewers: ["David Smith", "Emily Davis"],
    impactArea: "Legal/Regulatory Impact",
    riskDetails: "Assessment of data privacy compliance with GDPR and CCPA regulations. Identified potential gaps in data handling procedures and consent management.",
    mitigationPlan: "Implement enhanced data mapping, update privacy policies, and conduct staff training on data protection requirements."
  },
  {
    id: "RA-2024-002",
    description: "Third-Party Vendor Risk Evaluation",
    category: "Vendor Management",
    severity: "High",
    status: "Under Review",
    assignedDate: "2024-11-10",
    dueDate: "2024-11-28",
    department: "Procurement",
    assignedTo: "John Martinez",
    riskOwner: "Lisa Wang",
    reviewers: ["Robert Brown"],
    impactArea: "Operational Impact",
    riskDetails: "Comprehensive evaluation of third-party vendors' security practices, financial stability, and compliance with contractual obligations.",
    mitigationPlan: "Establish vendor risk scoring system, implement regular vendor audits, and create contingency plans for critical vendors."
  },
  {
    id: "RA-2024-003",
    description: "Financial Fraud Risk Assessment",
    category: "Financial",
    severity: "High",
    status: "Not Started",
    assignedDate: "2024-11-20",
    dueDate: "2024-12-05",
    department: "Finance",
    assignedTo: "Amanda Foster",
    riskOwner: "Thomas Lee",
    reviewers: ["Jennifer Kim", "Mark Thompson"],
    impactArea: "Financial Impact",
    riskDetails: "Evaluation of internal controls to prevent and detect financial fraud, including payment processing and expense management.",
    mitigationPlan: "Strengthen segregation of duties, implement dual authorization for high-value transactions, and enhance monitoring capabilities."
  },
  {
    id: "RA-2024-004",
    description: "Operational Process Review",
    category: "Operations",
    severity: "Medium",
    status: "In Progress",
    assignedDate: "2024-11-12",
    dueDate: "2024-11-29",
    department: "Operations",
    assignedTo: "Kevin Patel",
    riskOwner: "Rachel Green",
    reviewers: ["Steven Carter"],
    impactArea: "Operational Impact",
    riskDetails: "Review of key operational processes to identify inefficiencies and potential failure points in the supply chain.",
    mitigationPlan: "Document standard operating procedures, implement process automation where feasible, and establish performance metrics."
  },
  {
    id: "RA-2024-005",
    description: "Cybersecurity Vulnerability Scan",
    category: "IT Security",
    severity: "Critical",
    status: "Completed",
    assignedDate: "2024-11-01",
    dueDate: "2024-11-15",
    department: "IT Security",
    assignedTo: "Sarah Johnson",
    riskOwner: "Michael Chen",
    reviewers: ["David Smith"],
    impactArea: "Strategic Impact",
    riskDetails: "Comprehensive vulnerability assessment of IT infrastructure, including network security, application security, and endpoint protection.",
    mitigationPlan: "Patch critical vulnerabilities, implement network segmentation, and deploy advanced threat detection systems."
  },
  {
    id: "RA-2024-006",
    description: "Environmental Impact Assessment",
    category: "Compliance",
    severity: "Low",
    status: "Not Started",
    assignedDate: "2024-11-18",
    dueDate: "2024-12-10",
    department: "Sustainability",
    assignedTo: "Emma Wilson",
    riskOwner: "Oliver James",
    reviewers: ["Sophia Anderson"],
    impactArea: "Environmental Impact",
    riskDetails: "Assessment of environmental compliance and sustainability practices in manufacturing operations.",
    mitigationPlan: "Implement environmental monitoring systems, reduce waste generation, and establish sustainability reporting framework."
  },
  {
    id: "RA-2024-007",
    description: "Employee Safety Protocol Review",
    category: "Health & Safety",
    severity: "Medium",
    status: "Under Review",
    assignedDate: "2024-11-08",
    dueDate: "2024-11-27",
    department: "HR",
    assignedTo: "Daniel Garcia",
    riskOwner: "Michelle Rodriguez",
    reviewers: ["Christopher Lee", "Ashley Martinez"],
    impactArea: "Reputational Impact",
    riskDetails: "Review of workplace safety protocols and incident response procedures to ensure compliance with OSHA regulations.",
    mitigationPlan: "Update safety training programs, conduct regular safety drills, and enhance incident reporting mechanisms."
  },
  {
    id: "RA-2024-008",
    description: "Market Volatility Risk Analysis",
    category: "Financial",
    severity: "High",
    status: "In Progress",
    assignedDate: "2024-11-14",
    dueDate: "2024-12-01",
    department: "Finance",
    assignedTo: "Amanda Foster",
    riskOwner: "Thomas Lee",
    reviewers: ["Jennifer Kim"],
    impactArea: "Financial Impact",
    riskDetails: "Analysis of exposure to market volatility and economic fluctuations affecting investment portfolio and revenue streams.",
    mitigationPlan: "Diversify investment portfolio, implement hedging strategies, and establish financial reserves for market downturns."
  }
];

export default function App() {
  const [tasks, setTasks] = useState<RiskTask[]>(mockTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [showNewAssessment, setShowNewAssessment] = useState(false);
  const [selectedTask, setSelectedTask] = useState<RiskTask | null>(null);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || task.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    total: tasks.length,
    notStarted: tasks.filter(t => t.status === "Not Started").length,
    inProgress: tasks.filter(t => t.status === "In Progress").length,
    underReview: tasks.filter(t => t.status === "Under Review").length,
    completed: tasks.filter(t => t.status === "Completed").length,
    critical: tasks.filter(t => t.severity === "Critical").length
  };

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
    return new Date(dueDate) < new Date();
  };

  const handleSaveAssessment = (assessment: NewAssessment) => {
    const newTask: RiskTask = {
      id: `RA-2024-${String(tasks.length + 1).padStart(3, "0")}`,
      description: assessment.description,
      category: assessment.category,
      severity: assessment.severity,
      status: assessment.status,
      assignedDate: new Date().toISOString().split("T")[0],
      dueDate: assessment.dueDate,
      department: assessment.department,
      assignedTo: assessment.assignedTo,
      riskOwner: assessment.riskOwner,
      reviewers: assessment.reviewers,
      impactArea: assessment.impactArea,
      riskDetails: assessment.riskDetails,
      mitigationPlan: assessment.mitigationPlan
    };

    setTasks(prev => [newTask, ...prev]);
    setShowNewAssessment(false);
    toast.success("Risk assessment created successfully!", {
      description: `Task ${newTask.id} has been added to your dashboard.`
    });
  };

  if (selectedTask) {
    return (
      <ViewAssessment
        task={selectedTask}
        onBack={() => setSelectedTask(null)}
      />
    );
  }

  if (showNewAssessment) {
    return (
      <NewAssessmentForm
        onCancel={() => setShowNewAssessment(false)}
        onSave={handleSaveAssessment}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-primary">Risk Assessment Dashboard</h1>
            <p className="text-muted-foreground mt-1">Track and manage your assigned risk assessment tasks</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowNewAssessment(true)}>
            <AlertTriangle className="mr-2 h-4 w-4" />
            New Assessment
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardDescription>Total Tasks</CardDescription>
              <CardTitle className="text-primary">{statusCounts.total}</CardTitle>
            </CardHeader>
          </Card>
          
          <Card className="border-blue-300 bg-blue-50/50">
            <CardHeader className="pb-3">
              <CardDescription>In Progress</CardDescription>
              <CardTitle className="text-blue-700 flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {statusCounts.inProgress}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-orange-300 bg-orange-50/50">
            <CardHeader className="pb-3">
              <CardDescription>Critical Priority</CardDescription>
              <CardTitle className="text-orange-700 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                {statusCounts.critical}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-green-300 bg-green-50/50">
            <CardHeader className="pb-3">
              <CardDescription>Completed</CardDescription>
              <CardTitle className="text-green-700 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                {statusCounts.completed}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Assessment Tasks</CardTitle>
            <CardDescription>View and manage all assigned risk assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by task ID, description, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Not Started">Not Started</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader className="bg-primary/5">
                  <TableRow>
                    <TableHead>Task ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Assigned Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTasks.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center text-muted-foreground h-24">
                        No tasks found matching your criteria
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredTasks.map((task) => (
                      <TableRow key={task.id} className="hover:bg-accent/50">
                        <TableCell className="text-primary">{task.id}</TableCell>
                        <TableCell className="max-w-xs">
                          <div className="flex items-center gap-2">
                            {task.description}
                            {isOverdue(task.dueDate) && task.status !== "Completed" && (
                              <Badge variant="destructive" className="text-xs">
                                Overdue
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{task.category}</TableCell>
                        <TableCell>{task.department}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getSeverityColor(task.severity)}>
                            {task.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(task.status)}>
                            {task.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(task.assignedDate).toLocaleDateString()}</TableCell>
                        <TableCell className={isOverdue(task.dueDate) && task.status !== "Completed" ? "text-destructive" : ""}>
                          {new Date(task.dueDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" className="text-primary border-primary/30 hover:bg-primary/10" onClick={() => setSelectedTask(task)}>
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}