"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

type UploadBoxProps = {
  onFileSelect: (file: File) => void;
};

export default function UploadBox({ onFileSelect }: UploadBoxProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
    },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-blue-500 rounded-lg p-10 text-center cursor-pointer bg-white hover:bg-gray-50 transition"
    >
      <input {...getInputProps()} />

      {isDragActive ? (
        <p className="text-blue-600 font-semibold">
          Drop your CSV file here...
        </p>
      ) : (
        <>
          <p className="text-lg font-semibold">
            Drag & Drop CSV Here
          </p>

          <p className="text-gray-500 mt-2">
            or click to browse
          </p>
        </>
      )}
    </div>
  );
}