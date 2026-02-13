import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ShieldCheck, Upload, Download } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-blue-50">
        <div className="max-w-4xl w-full text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
              College IT Department <br />
              <span className="text-indigo-600">Digital Portal</span>
            </h1>
            <p className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto">
              A secure platform for students and staff to manage certificates, profiles, and academic records with ease.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-indigo-500/30 transition-all duration-300">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 py-6 rounded-full border-2">
                Sign In
              </Button>
            </Link>
          </motion.div>

          {/* 3D Card Effect Demo */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<ShieldCheck className="h-8 w-8 text-indigo-600" />}
              title="Secure Access"
              description="Role-based authentication ensures only authorized personnel access sensitive data."
            />
            <FeatureCard 
              icon={<Upload className="h-8 w-8 text-indigo-600" />}
              title="Easy Uploads"
              description="Staff can easily upload and manage student certificates in bulk."
            />
            <FeatureCard 
              icon={<Download className="h-8 w-8 text-indigo-600" />}
              title="Instant Retrieval"
              description="Students can view and download their certificates anytime, anywhere."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center space-y-4 perspective-1000"
    >
      <div className="p-4 bg-indigo-50 rounded-full">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </motion.div>
  );
}
