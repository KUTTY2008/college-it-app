import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { GraduationCap, LogOut, User as UserIcon, FileText } from 'lucide-react';

export default function Navbar() {
  const { currentUser, userData, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 hidden sm:block">IT Dept. Portal</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <>
                <div className="hidden md:flex items-center gap-6 mr-4">
                  <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                    Dashboard
                  </Link>
                  {userData?.role === 'student' && (
                     <Link to="/certificates" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                       My Certificates
                     </Link>
                  )}
                  {userData?.role === 'staff' && (
                     <Link to="/manage-certificates" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                       Manage Certificates
                     </Link>
                  )}
                </div>
                
                <div className="flex items-center gap-3">
                  <Link to="/profile">
                    <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2">
                      <UserIcon className="h-4 w-4" />
                      {userData?.name || 'Profile'}
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" onClick={handleLogout} className="flex items-center gap-2">
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/register">
                  <Button>Register</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
