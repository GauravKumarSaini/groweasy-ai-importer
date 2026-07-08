"use client";

import { useState } from "react";
import UploadBox from "@/components/UploadBox";
import PreviewTable from "@/components/PreviewTable";
import ResultTable from "@/components/ResultTable";
import api from "@/lib/api";

export default function Home() {
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState<any[]>([]);
  const [rows, setRows] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [skipped, setSkipped] = useState(0);

  const handleFile = async (file: File) => {
    setFileName(file.name);

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post("/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(response.data);

      setPreview(response.data.preview);
      setRows(response.data.rows);
    } catch (error) {
      console.error(error);
      alert("Failed to upload CSV.");
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    try {
      setImporting(true);

      const response = await api.post("/api/import", {
        rows,
      });
      console.log("AI Response:",response.data);

    const imported = response.data.records || [];
    setRecords(imported);
    setSkipped(rows.length - imported.length);
    } catch (error) {
      console.error(error);
      alert("AI Import failed.");
    } finally {
      setImporting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-900">
          GrowEasy AI CSV Importer
        </h1>

        <UploadBox onFileSelect={handleFile} />

        {fileName && (
          <div className="mt-6 bg-green-100 border border-green-300 p-4 rounded text-green-900 font-medium">
            <strong>Selected:</strong> {fileName}
          </div>
        )}

        {loading && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <div>
                <p className="font-semibold text-blue-700">
                  Uploading CSV...
                </p>
                <p className="text-sm text-blue-600">
                  Parsing your file for preview.
                </p>
              </div>
            </div>
          </div>
        )}

        <PreviewTable data={preview} />

        {rows.length > 0 && (
          <div className="mt-6 flex justify-center">
            <button
            onClick={handleImport}
            disabled={importing}
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {importing && (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              )}
            {importing ? "AI is analysing your CSV..." : "Confirm Import"}
            </button>
            {importing && (
              <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-xl p-5 shadow">
                <h3 className="text-lg font-bold text-indigo-700">
                  🤖 AI Processing
                </h3>
                <p className="text-gray-700 mt-2">
                  Gemini is extracting CRM fields from your CSV...
                </p>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-4 overflow-hidden">
                  <div className="h-3 bg-indigo-600 rounded-full animate-pulse w-full"></div>
                </div>
              </div>
            )}
          </div>
        )}
        {records.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            <div className="bg-green-100 border border-green-300 rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold text-green-700">
                ✅ Imported Records
              </h3>
              <p className="text-4xl font-bold text-green-900 mt-2">
                {records.length}
              </p>
            </div>
            <div className="bg-red-100 border border-red-300 rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold text-red-700">
                ❌ Skipped Records
              </h3>
              <p className="text-4xl font-bold text-red-900 mt-2">
                {skipped}
              </p>
            </div>
          </div>
)}
        <ResultTable records={records} />
      </div>
    </main>
  );
}