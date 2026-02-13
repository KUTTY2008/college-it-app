import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Loader2, FileText, Download, Filter } from 'lucide-react';
import { toast } from 'react-toastify';

interface Certificate {
  id: string;
  name: string;
  url: string;
  uploadDate: any;
  userId: string;
  userName: string;
  userRollNumber: string;
  userBatch: string;
}

export default function ManageCertificates() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState('2020-2024');

  useEffect(() => {
    fetchCertificates();
  }, [selectedBatch]);

  const fetchCertificates = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'certificates'), 
        where('userBatch', '==', selectedBatch),
        orderBy('uploadDate', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const certs: Certificate[] = [];
      querySnapshot.forEach((doc) => {
        certs.push({ id: doc.id, ...doc.data() } as Certificate);
      });
      setCertificates(certs);
    } catch (error) {
      console.error("Error fetching certificates:", error);
      toast.error("Failed to fetch certificates.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="mb-8">
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
             <Filter className="h-5 w-5 text-indigo-600" /> Filter by Batch
           </CardTitle>
        </CardHeader>
        <CardContent>
           <div className="flex items-end gap-4">
             <div className="w-full max-w-xs">
               <label className="text-sm font-medium text-slate-700 mb-2 block">Select Batch</label>
               <select 
                 className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                 value={selectedBatch}
                 onChange={(e) => setSelectedBatch(e.target.value)}
               >
                 <option value="2020-2024">2020-2024</option>
                 <option value="2021-2025">2021-2025</option>
                 <option value="2022-2026">2022-2026</option>
                 <option value="2023-2027">2023-2027</option>
               </select>
             </div>
             <Button onClick={fetchCertificates}>Apply Filter</Button>
           </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Student Certificates ({certificates.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
          ) : certificates.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              No certificates found for this batch.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                  <tr>
                    <th className="px-6 py-3">Student Name</th>
                    <th className="px-6 py-3">Roll Number</th>
                    <th className="px-6 py-3">Certificate Name</th>
                    <th className="px-6 py-3">Upload Date</th>
                    <th className="px-6 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {certificates.map((cert) => (
                    <tr key={cert.id} className="bg-white border-b hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-900">{cert.userName}</td>
                      <td className="px-6 py-4">{cert.userRollNumber}</td>
                      <td className="px-6 py-4">{cert.name}</td>
                      <td className="px-6 py-4">{new Date(cert.uploadDate).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1">
                          <Download className="h-4 w-4" /> Download
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
