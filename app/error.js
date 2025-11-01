"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Alert variant="destructive" className="max-w-2xl py-8">
        <AlertCircle className="h-5 w-5" />
        <AlertTitle className="text-xl">Something went wrong!</AlertTitle>
        <AlertDescription className="mt-3">
          <p className="mb-4 text-base">{error.message || "An unexpected error occurred."}</p>
          <Button onClick={() => reset()} variant="outline" size="lg">
            Try again
          </Button>
        </AlertDescription>
      </Alert>
    </div>
  );
}
