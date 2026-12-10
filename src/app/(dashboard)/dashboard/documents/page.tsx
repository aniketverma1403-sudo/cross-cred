"use client";

import { useRef, useState } from "react";

import {
  Upload,
  FileText,
  Trash2,
  Files,
  ShieldCheck,
} from "lucide-react";

import { PageTitle } from "@/components/ui/dashboard/page-title";
import { SectionCard } from "@/components/ui/dashboard/section-card";
import { StatusBadge } from "@/components/ui/dashboard/status-badge";

import { documents as initialDocuments } from "@/lib/dashboard-data";

type DocumentItem = {
  name: string;
  category: string;
  date: string;
  status: "Verified" | "Pending" | "In Review";
  size: string;
};

export default function DocumentsPage() {
  const [items, setItems] = useState<DocumentItem[]>(
    initialDocuments as DocumentItem[]
  );

  const fileInput = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    const selected = Array.from(files);

    const invalid = selected.find(
      (file) =>
        !allowedTypes.includes(file.type) ||
        file.size > 10 * 1024 * 1024
    );

    if (invalid) {
      alert("Only PDF, JPG and PNG files up to 10 MB are allowed.");
      return;
    }

    const newDocuments = selected.map((file) => ({
      name: file.name,
      category: "New Upload",
      date: new Date().toLocaleDateString(),
      status: "Pending" as const,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
    }));

    setItems((previous) => [...newDocuments, ...previous]);

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  }

  function removeDocument(index: number) {
    setItems((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  return (
    <div className="space-y-8">

      <PageTitle
        eyebrow="DOCUMENT CENTER"
        title="My Documents"
        description="Manage the financial documents required for your CrossCred profile."
      />

      {/* Upload Area */}
      <SectionCard
        title="Upload financial documents"
        description="Accepted formats: PDF, JPG and PNG. Maximum size: 10 MB per file."
      >
        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            handleFiles(event.dataTransfer.files);
          }}
          className="rounded-xl border-2 border-dashed border-brand-border bg-brand-background px-5 py-12 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-teal-light text-brand-teal">
            <Upload size={26} />
          </div>

          <h3 className="mt-4 font-semibold text-brand-navy">
            Upload your documents
          </h3>

          <p className="mt-2 text-sm text-brand-slate">
            Drag and drop files here or browse your device.
          </p>

          <input
            ref={fileInput}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(event) =>
              handleFiles(event.target.files)
            }
          />

          <button
            onClick={() => fileInput.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-teal px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-teal/90"
          >
            <Upload size={16} />
            Browse Files
          </button>
        </div>

        <p className="mt-4 text-xs text-brand-slate">
          Demo mode: files are not uploaded to secure cloud storage yet.
        </p>
      </SectionCard>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-brand-border bg-white p-5">
          <Files className="text-brand-teal" size={22} />
          <p className="mt-3 text-sm text-brand-slate">Total Documents</p>
          <h3 className="mt-1 text-2xl font-bold text-brand-navy">
            {items.length}
          </h3>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <ShieldCheck className="text-brand-teal" size={22} />
          <p className="mt-3 text-sm text-brand-slate">Verified</p>
          <h3 className="mt-1 text-2xl font-bold text-brand-navy">
            {items.filter((item) => item.status === "Verified").length}
          </h3>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <FileText className="text-brand-teal" size={22} />
          <p className="mt-3 text-sm text-brand-slate">Pending / Review</p>
          <h3 className="mt-1 text-2xl font-bold text-brand-navy">
            {items.filter((item) => item.status !== "Verified").length}
          </h3>
        </div>
      </div>

      {/* Document List */}
      <SectionCard
        title="Uploaded documents"
        description="Your document records and their current status"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-162.5 text-left text-sm">
            <thead>
              <tr className="border-b border-brand-border text-xs text-brand-slate">
                <th className="pb-4 font-medium">Document</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Size</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {items.map((doc, index) => (
                <tr
                  key={`${doc.name}-${index}`}
                  className="border-b border-brand-border last:border-0"
                >
                  <td className="py-4 font-medium text-brand-navy">
                    <div className="flex items-center gap-2">
                      <FileText size={18} className="text-brand-teal" />
                      {doc.name}
                    </div>
                  </td>

                  <td className="py-4 text-brand-slate">
                    {doc.category}
                  </td>

                  <td className="py-4 text-brand-slate">
                    {doc.date}
                  </td>

                  <td className="py-4 text-brand-slate">
                    {doc.size}
                  </td>

                  <td className="py-4">
                    <StatusBadge status={doc.status} />
                  </td>

                  <td className="py-4">
                    <button
                      onClick={() => removeDocument(index)}
                      aria-label={`Remove ${doc.name}`}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {items.length === 0 && (
            <p className="py-10 text-center text-sm text-brand-slate">
              No documents available.
            </p>
          )}
        </div>
      </SectionCard>

    </div>
  );
}
