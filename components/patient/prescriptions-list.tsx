import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Eye,
  Download,
  FileText,
} from "lucide-react";

const prescriptions = [
  {
    id: 1,
    title: "Cardiology Prescription",
    date: "20 Apr 2025",
  },
  {
    id: 2,
    title: "Dentist Prescription",
    date: "25 Mar 2025",
  },
  {
    id: 3,
    title: "Neurology Prescription",
    date: "12 Mar 2025",
  },
  {
    id: 4,
    title: "Orthopedic Prescription",
    date: "02 Feb 2025",
  },
];

export default function PrescriptionsList() {
  return (
    <Card className="border shadow-sm">
      <CardHeader className="border-b pb-4">
        <CardTitle className="text-xl font-semibold">
          Prescriptions
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <div className="max-h-[360px] overflow-y-auto">
          {prescriptions.map((item, index) => (
            <div
              key={item.id}
              className={`flex items-center justify-between px-4 transition-colors hover:bg-muted/30 ${
                index !== prescriptions.length - 1
                  ? "border-b"
                  : ""
              }`}
            >
              {/* Prescription Info */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950">
                  <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>

                <div>
                  <h4 className="text-sm font-medium">
                    {item.title}
                  </h4>

                  <p className="text-xs text-muted-foreground">
                    Issued on {item.date}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button className="flex h-9 w-9 items-center justify-center rounded-md border hover:bg-muted transition-colors">
                  <Eye className="h-4 w-4" />
                </button>

                <button className="flex h-9 w-9 items-center justify-center rounded-md border hover:bg-muted transition-colors">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}