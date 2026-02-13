import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { User, Mail, Hash, Phone, Calendar, Briefcase } from 'lucide-react';

export default function Profile() {
  const { userData } = useAuth();

  if (!userData) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">My Profile</h1>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-indigo-600" /> Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProfileField label="Full Name" value={userData.name} icon={<User className="h-4 w-4" />} />
              <ProfileField label="Email" value={userData.email} icon={<Mail className="h-4 w-4" />} />
              <ProfileField label="Role" value={userData.role?.toUpperCase() || ''} icon={<Briefcase className="h-4 w-4" />} />
              
              {userData.role === 'student' && (
                <>
                  <ProfileField label="Roll Number" value={userData.rollNumber || 'N/A'} icon={<Hash className="h-4 w-4" />} />
                  <ProfileField label="Mobile Number" value={userData.mobileNumber || 'N/A'} icon={<Phone className="h-4 w-4" />} />
                  <ProfileField label="Batch" value={userData.batch || 'N/A'} icon={<Calendar className="h-4 w-4" />} />
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ProfileField({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-500 flex items-center gap-2">
        {icon} {label}
      </label>
      <div className="text-base font-medium text-slate-900 p-3 bg-slate-50 rounded-md border border-slate-100">
        {value}
      </div>
    </div>
  );
}
