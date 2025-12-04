import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Save, X, UserPlus, Trash2 } from "lucide-react";
import { Badge } from "./ui/badge";

interface NewAssessmentFormProps {
  onCancel: () => void;
  onSave: (assessment: NewAssessment) => void;
}

export interface NewAssessment {
  description: string;
  category: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Not Started" | "In Progress" | "Under Review" | "Completed";
  dueDate: string;
  department: string;
  assignedTo: string;
  riskOwner: string;
  reviewers: string[];
  riskDetails: string;
  mitigationPlan: string;
  impactArea: string;
}

export function NewAssessmentForm({ onCancel, onSave }: NewAssessmentFormProps) {
  const [formData, setFormData] = useState<NewAssessment>({
    description: "",
    category: "",
    severity: "Medium",
    status: "Not Started",
    dueDate: "",
    department: "",
    assignedTo: "",
    riskOwner: "",
    reviewers: [],
    riskDetails: "",
    mitigationPlan: "",
    impactArea: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reviewerInput, setReviewerInput] = useState<string>("");

  const handleChange = (field: keyof NewAssessment, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }
    if (!formData.category) {
      newErrors.category = "Category is required";
    }
    if (!formData.department.trim()) {
      newErrors.department = "Department is required";
    }
    if (!formData.assignedTo.trim()) {
      newErrors.assignedTo = "Assigned to is required";
    }
    if (!formData.riskOwner.trim()) {
      newErrors.riskOwner = "Risk owner is required";
    }
    if (!formData.dueDate) {
      newErrors.dueDate = "Due date is required";
    }
    if (!formData.riskDetails.trim()) {
      newErrors.riskDetails = "Risk details are required";
    }
    if (!formData.impactArea) {
      newErrors.impactArea = "Impact area is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  const handleAddReviewer = () => {
    if (reviewerInput.trim() && !formData.reviewers.includes(reviewerInput.trim())) {
      setFormData(prev => ({
        ...prev,
        reviewers: [...prev.reviewers, reviewerInput.trim()]
      }));
      setReviewerInput("");
    }
  };

  const handleRemoveReviewer = (reviewer: string) => {
    setFormData(prev => ({
      ...prev,
      reviewers: prev.reviewers.filter(r => r !== reviewer)
    }));
  };

  const handleReviewerKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddReviewer();
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onCancel} className="text-primary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="bg-primary/5 border-b">
            <CardTitle className="text-primary">Create New Risk Assessment</CardTitle>
            <CardDescription>Fill in the details to create a new risk assessment task</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-primary pb-2 border-b">Basic Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="description">Task Description *</Label>
                    <Input
                      id="description"
                      placeholder="e.g., Data Privacy Compliance Assessment"
                      value={formData.description}
                      onChange={(e) => handleChange("description", e.target.value)}
                      className={errors.description ? "border-destructive" : ""}
                    />
                    {errors.description && (
                      <p className="text-destructive text-sm">{errors.description}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
                      <SelectTrigger id="category" className={errors.category ? "border-destructive" : ""}>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Compliance">Compliance</SelectItem>
                        <SelectItem value="Vendor Management">Vendor Management</SelectItem>
                        <SelectItem value="Financial">Financial</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                        <SelectItem value="IT Security">IT Security</SelectItem>
                        <SelectItem value="Health & Safety">Health & Safety</SelectItem>
                        <SelectItem value="Legal">Legal</SelectItem>
                        <SelectItem value="Reputational">Reputational</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.category && (
                      <p className="text-destructive text-sm">{errors.category}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">Department *</Label>
                    <Input
                      id="department"
                      placeholder="e.g., IT Security"
                      value={formData.department}
                      onChange={(e) => handleChange("department", e.target.value)}
                      className={errors.department ? "border-destructive" : ""}
                    />
                    {errors.department && (
                      <p className="text-destructive text-sm">{errors.department}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="assignedTo">Assigned To *</Label>
                    <Input
                      id="assignedTo"
                      placeholder="e.g., John Smith"
                      value={formData.assignedTo}
                      onChange={(e) => handleChange("assignedTo", e.target.value)}
                      className={errors.assignedTo ? "border-destructive" : ""}
                    />
                    {errors.assignedTo && (
                      <p className="text-destructive text-sm">{errors.assignedTo}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="riskOwner">Risk Owner *</Label>
                    <Input
                      id="riskOwner"
                      placeholder="e.g., Jane Doe"
                      value={formData.riskOwner}
                      onChange={(e) => handleChange("riskOwner", e.target.value)}
                      className={errors.riskOwner ? "border-destructive" : ""}
                    />
                    {errors.riskOwner && (
                      <p className="text-destructive text-sm">{errors.riskOwner}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reviewers">Reviewers</Label>
                  <div className="flex gap-2">
                    <Input
                      id="reviewers"
                      placeholder="Enter reviewer name and press Enter or click Add"
                      value={reviewerInput}
                      onChange={(e) => setReviewerInput(e.target.value)}
                      onKeyPress={handleReviewerKeyPress}
                    />
                    <Button type="button" variant="outline" onClick={handleAddReviewer}>
                      <UserPlus className="h-4 w-4" />
                    </Button>
                  </div>
                  {formData.reviewers.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.reviewers.map((reviewer, index) => (
                        <Badge key={index} variant="secondary" className="text-sm pr-1">
                          {reviewer}
                          <button
                            type="button"
                            onClick={() => handleRemoveReviewer(reviewer)}
                            className="ml-2 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Risk Classification */}
              <div className="space-y-4">
                <h3 className="text-primary pb-2 border-b">Risk Classification</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="severity">Severity Level *</Label>
                    <Select value={formData.severity} onValueChange={(value) => handleChange("severity", value as any)}>
                      <SelectTrigger id="severity">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Initial Status *</Label>
                    <Select value={formData.status} onValueChange={(value) => handleChange("status", value as any)}>
                      <SelectTrigger id="status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Not Started">Not Started</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Under Review">Under Review</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date *</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => handleChange("dueDate", e.target.value)}
                      className={errors.dueDate ? "border-destructive" : ""}
                    />
                    {errors.dueDate && (
                      <p className="text-destructive text-sm">{errors.dueDate}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="impactArea">Impact Area *</Label>
                  <Select value={formData.impactArea} onValueChange={(value) => handleChange("impactArea", value)}>
                    <SelectTrigger id="impactArea" className={errors.impactArea ? "border-destructive" : ""}>
                      <SelectValue placeholder="Select impact area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Financial Impact">Financial Impact</SelectItem>
                      <SelectItem value="Operational Impact">Operational Impact</SelectItem>
                      <SelectItem value="Reputational Impact">Reputational Impact</SelectItem>
                      <SelectItem value="Legal/Regulatory Impact">Legal/Regulatory Impact</SelectItem>
                      <SelectItem value="Strategic Impact">Strategic Impact</SelectItem>
                      <SelectItem value="Environmental Impact">Environmental Impact</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.impactArea && (
                    <p className="text-destructive text-sm">{errors.impactArea}</p>
                  )}
                </div>
              </div>

              {/* Detailed Assessment */}
              <div className="space-y-4">
                <h3 className="text-primary pb-2 border-b">Detailed Assessment</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="riskDetails">Risk Details *</Label>
                  <Textarea
                    id="riskDetails"
                    placeholder="Describe the risk in detail, including potential threats, vulnerabilities, and likelihood..."
                    value={formData.riskDetails}
                    onChange={(e) => handleChange("riskDetails", e.target.value)}
                    rows={5}
                    className={errors.riskDetails ? "border-destructive" : ""}
                  />
                  {errors.riskDetails && (
                    <p className="text-destructive text-sm">{errors.riskDetails}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mitigationPlan">Mitigation Plan</Label>
                  <Textarea
                    id="mitigationPlan"
                    placeholder="Outline the proposed mitigation strategies and control measures..."
                    value={formData.mitigationPlan}
                    onChange={(e) => handleChange("mitigationPlan", e.target.value)}
                    rows={5}
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <Button type="button" variant="outline" onClick={onCancel}>
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
                <Button type="submit" className="bg-primary hover:bg-primary/90">
                  <Save className="mr-2 h-4 w-4" />
                  Create Assessment
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}