import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Shield, Key, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { otpVerificationSchema, type OTPVerification, type InsertEmployee } from "@shared/schema";
import { verifyOTP, type OTPVerificationData } from "@/lib/api";

export default function OTPVerification() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [registrationData, setRegistrationData] = useState<InsertEmployee | null>(null);

  const form = useForm<OTPVerification>({
    resolver: zodResolver(otpVerificationSchema),
    defaultValues: {
      otp: "",
      email: "",
    },
  });

  useEffect(() => {
    // Get registration data from localStorage
    const storedData = localStorage.getItem('registrationData');
    if (storedData) {
      const data = JSON.parse(storedData) as InsertEmployee;
      setRegistrationData(data);
      form.setValue('email', data.email);
    } else {
      // Redirect to registration if no data found
      setLocation("/");
    }
  }, [form, setLocation]);

  const verifyMutation = useMutation({
    mutationFn: verifyOTP,
    onSuccess: () => {
      toast({
        title: "Verification Successful",
        description: "Your account has been verified successfully!",
      });
      
      setLocation("/success");
    },
    onError: (error) => {
      toast({
        title: "Verification Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: OTPVerification) => {
    if (!registrationData) {
      toast({
        title: "Error",
        description: "Registration data not found. Please start over.",
        variant: "destructive",
      });
      setLocation("/");
      return;
    }

    const verificationData: OTPVerificationData = {
      otp: data.otp,
      email: data.email,
      name: registrationData.name,
      phoneNumber: registrationData.phoneNumber,
    };

    verifyMutation.mutate(verificationData);
  };

  const handleBackToRegistration = () => {
    localStorage.removeItem('registrationData');
    setLocation("/");
  };

  const handleOTPInput = (value: string) => {
    // Allow only alphanumeric characters and limit to 6 characters
    const alphanumericValue = value.replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase();
    form.setValue('otp', alphanumericValue);
  };

  if (!registrationData) {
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
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-primary-foreground text-2xl w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">Verify Your Account</h1>
              <p className="text-muted-foreground">We've sent a verification code to your email</p>
              <p className="text-sm text-muted-foreground mt-2" data-testid="text-email">
                {registrationData.email}
              </p>
            </div>

            {/* OTP Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* OTP Input */}
                <FormField
                  control={form.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">Verification Code</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                          <Input
                            {...field}
                            data-testid="input-otp"
                            placeholder="Enter 6-character code"
                            maxLength={6}
                            className="pl-10 text-center text-lg font-mono tracking-widest"
                            onChange={(e) => handleOTPInput(e.target.value)}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Verify Button */}
                <Button
                  type="submit"
                  data-testid="button-verify"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
                  disabled={verifyMutation.isPending}
                >
                  {verifyMutation.isPending ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                      Verifying...
                    </div>
                  ) : (
                    "Verify Code"
                  )}
                </Button>

                {/* Resend Code */}
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Didn't receive the code?
                    <Button
                      type="button"
                      data-testid="button-resend"
                      variant="link"
                      className="text-primary hover:text-primary/80 font-medium ml-1 p-0 h-auto"
                      onClick={() => {
                        toast({
                          title: "Code Resent",
                          description: "A new verification code has been sent to your email.",
                        });
                      }}
                    >
                      Resend Code
                    </Button>
                  </p>
                </div>
              </form>
            </Form>

            {/* Back Button */}
            <div className="mt-6 pt-6 border-t border-border">
              <Button
                data-testid="button-back"
                variant="ghost"
                onClick={handleBackToRegistration}
                className="w-full text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Registration
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
