import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <header className="text-center mb-16">
          <Skeleton className="h-14 w-96 mx-auto mb-4" />
          <Skeleton className="h-7 w-[600px] max-w-full mx-auto" />
        </header>

        <div className="mb-10 text-center">
          <Skeleton className="h-8 w-40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="flex flex-col overflow-hidden">
              <CardHeader className="p-0">
                <Skeleton className="w-full aspect-square" />
              </CardHeader>
              
              <CardContent className="flex-1 p-5">
                <Skeleton className="h-7 w-full mb-2" />
                <Skeleton className="h-5 w-full mb-1" />
                <Skeleton className="h-5 w-3/4 mb-4" />
                <div className="flex items-center justify-between">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </CardContent>
              
              <CardFooter className="p-5 pt-0">
                <Skeleton className="h-11 w-full" />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
