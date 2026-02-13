import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { toast } from 'react-toastify';
import { UserRole } from '@/contexts/AuthContext';
import { Check, User, Users } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function Register() {
  const [role, setRole] = useState<UserRole>('student');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Common fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Student fields
  const [rollNumber, setRollNumber] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [batch, setBatch] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    setLoading(true);

    try {
      // 1. Create Auth User
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Update Profile Name
      await updateProfile(user, {
        displayName: name
      });

      // 3. Send Verification Email
      await sendEmailVerification(user);

      // 4. Create Firestore Document
      const userData: any = {
        uid: user.uid,
        email: user.email,
        name: name,
        role: role,
        createdAt: new Date().toISOString()
      };

      if (role === 'student') {
        userData.rollNumber = rollNumber;
        userData.mobileNumber = mobileNumber;
        userData.batch = batch;
      }

      await setDoc(doc(db, 'users', user.uid), userData);

      toast.success("Registration successful! Please check your email for verification.");
      
      // Redirect to verify email page
      navigate('/verify-email');
      
    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/email-already-in-use') {
        toast.error("Email is already registered.");
      } else {
        toast.error("Failed to register. " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>
            Join the IT Department Portal
          </CardDescription>
        </CardHeader>
        
        <div className="px-6 pb-2">
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={cn(
                "flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
                role === 'student' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600 hover:text-slate-900"
              )}
            >
              <User className="h-4 w-4" /> Student
            </button>
            <button
              type="button"
              onClick={() => setRole('staff')}
              className={cn(
                "flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
                role === 'staff' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600 hover:text-slate-900"
              )}
            >
              <Users className="h-4 w-4" /> Staff
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <Input
              label="Full Name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            
            <Input
              type="email"
              label="Email Address"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {role === 'student' && (
              <>
                <Input
                  label="Roll Number"
                  placeholder="e.g. 21IT001"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  required
                />
                <Input
                  label="Mobile Number"
                  placeholder="e.g. 9876543210"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  required
                />
                <div>
                   <label className="text-sm font-medium leading-none text-slate-700 mb-2 block">Batch</label>
                   <select 
                     className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                     value={batch}
                     onChange={(e) => setBatch(e.target.value)}
                     required
                   >
                     <option value="" disabled>Select Batch</option>
                     <option value="2020-2024">2020-2024</option>
                     <option value="2021-2025">2021-2025</option>
                     <option value="2022-2026">2022-2026</option>
                     <option value="2023-2027">2023-2027</option>
                   </select>
                </div>
              </>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                type="password"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Input
                type="password"
                label="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full" isLoading={loading}>
              Register as {role === 'student' ? 'Student' : 'Staff'}
            </Button>
            <div className="text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                Sign In
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
