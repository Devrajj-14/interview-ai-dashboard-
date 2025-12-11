'use client';

import { useState, useCallback } from 'react';
import { useUIStore } from '@/stores/useUIStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, Check } from 'lucide-react';
import { toast } from 'sonner';

export function ResumeUploader() {
  const { resumeUploaderOpen, setResumeUploaderOpen } = useUIStore();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      simulateUpload(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  });

  const simulateUpload = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          toast.success('Resume uploaded successfully');
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // TODO: Implement actual file upload to Supabase Storage
    // const { data, error } = await supabase.storage
    //   .from('resumes')
    //   .upload(`${user.id}/${file.name}`, file);
  };

  const handleClose = () => {
    setResumeUploaderOpen(false);
    setUploadedFile(null);
    setUploadProgress(0);
    setIsUploading(false);
  };

  const handleSave = () => {
    // TODO: Update candidate profile with resume URL
    toast.success('Resume saved to profile');
    handleClose();
  };

  return (
    <Dialog open={resumeUploaderOpen} onOpenChange={setResumeUploaderOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload Resume</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {!uploadedFile ? (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-primary bg-primary/5'
                  : 'border-muted-foreground/25 hover:border-primary/50'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <div className="space-y-2">
                <div className="font-medium">
                  {isDragActive
                    ? 'Drop your resume here'
                    : 'Drag & drop your resume here'}
                </div>
                <div className="text-sm text-muted-foreground">
                  or click to browse files
                </div>
                <div className="text-xs text-muted-foreground">
                  Supports PDF, DOC, DOCX (max 5MB)
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{uploadedFile.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
                {uploadProgress === 100 ? (
                  <Check className="w-5 h-5 text-green-600" />
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setUploadedFile(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {isUploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} />
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!uploadedFile || uploadProgress < 100}
            >
              Save Resume
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}