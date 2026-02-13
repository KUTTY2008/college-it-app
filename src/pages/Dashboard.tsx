import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { FileText, User, Upload, Download, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { userData } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome back, <span className="text-indigo-600">{userData?.name}</span>
        </h1>
        <p className="text-slate-600 mt-2">
          {userData?.role === 'student' 
            ? 'Manage your academic profile and certificates.' 
            : 'Manage student records and department documents.'}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {userData?.role === 'student' ? (
          <>
            <DashboardCard
              title="My Profile"
              icon={<User className="h-6 w-6 text-indigo-600" />}
              description="View and edit your personal details."
              action={<Link to="/profile"><Button variant="outline" className="w-full">View Profile</Button></Link>}
            />
            <DashboardCard
              title="My Certificates"
              icon={<FileText className="h-6 w-6 text-green-600" />}
              description="Access all your uploaded certificates."
              action={<Link to="/certificates"><Button variant="outline" className="w-full">View Certificates</Button></Link>}
            />
            <DashboardCard
              title="Upload New"
              icon={<Upload className="h-6 w-6 text-blue-600" />}
              description="Upload new achievements or documents."
              action={<Link to="/certificates"><Button variant="outline" className="w-full">Upload Now</Button></Link>}
            />
          </>
        ) : (
          <>
             <DashboardCard
              title="My Profile"
              icon={<User className="h-6 w-6 text-indigo-600" />}
              description="View your staff profile details."
              action={<Link to="/profile"><Button variant="outline" className="w-full">View Profile</Button></Link>}
            />
            <DashboardCard
              title="Manage Certificates"
              icon={<GraduationCap className="h-6 w-6 text-indigo-600" />}
              description="View and manage student certificates."
              action={<Link to="/manage-certificates"><Button variant="outline" className="w-full">Manage Records</Button></Link>}
            />
             <DashboardCard
              title="Bulk Upload"
              icon={<Upload className="h-6 w-6 text-orange-600" />}
              description="Upload certificates for a batch."
              action={<Link to="/manage-certificates"><Button variant="outline" className="w-full">Upload</Button></Link>}
            />
          </>
        )}
      </div>
    </div>
  );
}

function DashboardCard({ title, icon, description, action }: { title: string, icon: React.ReactNode, description: string, action: React.ReactNode }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-lg font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-500 mb-4">{description}</p>
        {action}
      </CardContent>
    </Card>
  );
}
