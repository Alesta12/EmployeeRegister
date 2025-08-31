import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { CheckCircle, Plus, BarChart3, User, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { type InsertEmployee } from "@shared/schema";

export default function Success() {
  const [, setLocation] = useLocation();
  const [employeeData, setEmployeeData] = useState<InsertEmployee | null>(null);

  useEffect(() => {
    // Get registration data from localStorage
    const storedData = localStorage.getItem('registrationData');
    if (storedData) {
      const data = JSON.parse(storedData) as InsertEmployee;
      setEmployeeData(data);
    } else {
      // Redirect to registration if no data found
      setLocation("/");
    }
  }, [setLocation]);

  const handleRegisterAnother = () => {
    localStorage.removeItem('registrationData');
    setLocation("/");
  };

  const handleViewDashboard = () => {
    // Placeholder for dashboard navigation
    alert('Dashboard feature will be implemented in the full application');
  };

  if (!employeeData) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <Card className="bg-card rounded-lg shadow-lg border border-border slide-in">
          <CardContent className="p-8">
            {/* Success Header */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-green-600 w-12 h-12" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Registration Successful!</h1>
              <p className="text-muted-foreground">Your employee account has been verified and created successfully</p>
            </div>

            {/* Employee Details Summary */}
            <div className="bg-secondary/50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Employee Details</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <User className="text-muted-foreground w-5 h-5" />
                  <span className="text-sm text-muted-foreground ml-3 w-20">Name:</span>
                  <span className="text-sm text-foreground font-medium" data-testid="text-employee-name">
                    {employeeData.name}
                  </span>
                </div>
                <div className="flex items-center">
                  <Mail className="text-muted-foreground w-5 h-5" />
                  <span className="text-sm text-muted-foreground ml-3 w-20">Email:</span>
                  <span className="text-sm text-foreground font-medium" data-testid="text-employee-email">
                    {employeeData.email}
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="text-muted-foreground w-5 h-5" />
                  <span className="text-sm text-muted-foreground ml-3 w-20">Phone:</span>
                  <span className="text-sm text-foreground font-medium" data-testid="text-employee-phone">
                    {employeeData.phoneNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                data-testid="button-register-another"
                onClick={handleRegisterAnother}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
              >
                <Plus className="w-4 h-4 mr-2" />
                Register Another Employee
              </Button>

              <Button
                data-testid="button-dashboard"
                onClick={handleViewDashboard}
                variant="secondary"
                className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium py-3"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                View Employee Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
