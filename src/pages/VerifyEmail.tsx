import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sendEmailVerification } from 'firebase/auth';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { toast } from 'react-toastify';
import { Mail, RefreshCw } from 'lucide-react';

export default function VerifyEmail() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [resending, setResending] = useState(false);

  useEffect(() => {
    // If no user is logged in, redirect to login
    if (!currentUser) {
      navigate('/login');
      return;
    }

    // If already verified, redirect to dashboard
    if (currentUser.emailVerified) {
      navigate('/dashboard');
    }

    // Poll for verification status every 3 seconds
    const interval = setInterval(async () => {
      await currentUser.reload();
      if (currentUser.emailVerified) {
        toast.success("Email verified!");
        navigate('/dashboard');
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [currentUser, navigate]);

  const handleResendEmail = async () => {
    if (!currentUser) return;
    setResending(true);
    try {
      await sendEmailVerification(currentUser);
      toast.success("Verification email sent!");
    } catch (error: any) {
      if (error.code === 'auth/too-many-requests') {
        toast.error("Too many requests. Please wait a bit.");
      } else {
        toast.error("Failed to send email.");
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-indigo-100 p-4 rounded-full mb-4 w-16 h-16 flex items-center justify-center">
            <Mail className="h-8 w-8 text-indigo-600" />
          </div>
          <CardTitle>Verify your email</CardTitle>
          <CardDescription>
            We've sent a verification link to <strong>{currentUser?.email}</strong>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-slate-600">
            Please click the link in the email to verify your account. Once verified, you will be automatically redirected.
          </p>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <Button 
            variant="outline" 
            onClick={handleResendEmail} 
            isLoading={resending}
            className="w-full"
          >
            <RefreshCw className="mr-2 h-4 w-4" /> Resend Email
          </Button>
          <Button variant="ghost" onClick={() => window.location.reload()} className="w-full">
            I've verified my email
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
