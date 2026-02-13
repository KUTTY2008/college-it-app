import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, query, where, getDocs, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { toast } from 'react-toastify';
import { FileText, Upload, Download, Loader2 } from 'lucide-react';

interface Certificate {
  id: string;
  name: string;
  url: string;
  uploadDate: any;
  userId: string;
}

export default function Certificates() {
  const { userData } = useAuth();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [certName, setCertName] = useState('');

  useEffect(() => {
    fetchCertificates();
  }, [userData]);

  const fetchCertificates = async () => {
    if (!userData) return;
    try {
      const q = query(
        collection(db, 'certificates'), 
        where('userId', '==', userData.uid),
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
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !certName || !userData) {
        toast.error("Please select a file and enter a name.");
        return;
    }

    setUploading(true);
    try {
      // 1. Upload to Storage
      const storageRef = ref(storage, `certificates/${userData.uid}/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);

      // 2. Save to Firestore
      await addDoc(collection(db, 'certificates'), {
        userId: userData.uid,
        userName: userData.name,
        userBatch: userData.batch,
        userRollNumber: userData.rollNumber,
        name: certName,
        url: downloadURL,
        uploadDate: new Date().toISOString()
      });

      toast.success("Certificate uploaded successfully!");
      setFile(null);
      setCertName('');
      fetchCertificates();
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Failed to upload certificate.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Upload Section */}
        <div className="w-full md:w-1/3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-indigo-600" /> Upload Certificate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpload} className="space-y-4">
                <Input 
                  label="Certificate Name" 
                  placeholder="e.g. Java Course Completion" 
                  value={certName}
                  onChange={(e) => setCertName(e.target.value)}
                  required
                />
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">File</label>
                  <input 
                    type="file" 
                    onChange={handleFileChange}
                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    accept=".pdf,.jpg,.jpeg,.png"
                    required
                  />
                </div>
                <Button type="submit" className="w-full" isLoading={uploading}>
                  Upload
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* List Section */}
        <div className="w-full md:w-2/3">
          <Card className="h-full">
             <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-indigo-600" /> My Certificates
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                </div>
              ) : certificates.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  No certificates uploaded yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100 hover:bg-slate-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-indigo-500" />
                        <div>
                          <h4 className="font-medium text-slate-900">{cert.name}</h4>
                          <p className="text-xs text-slate-500">
                            Uploaded on {new Date(cert.uploadDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <a href={cert.url} target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
