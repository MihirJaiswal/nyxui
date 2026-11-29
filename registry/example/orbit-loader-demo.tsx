import { OrbitLoader } from "@/registry/ui/orbit-loader";

export const OrbitLoaderDemo = () => {
  return (
    <div className="flex min-h-80 w-full flex-col items-center justify-center gap-12 rounded-lg bg-background px-4 py-16 text-foreground">
      <div className="flex items-center gap-12">
        <OrbitLoader size={40} rings={2} speed={1} />
        <OrbitLoader size={72} rings={3} className="text-brand" />
        <OrbitLoader size={56} rings={4} speed={1.6} tail={200} />
      </div>

      {/* In context: an inline loading state. */}
      <div className="flex items-center gap-3 rounded-full bg-card py-2 pr-4 pl-2 smooth-shadow-ring-sm">
        <OrbitLoader size={24} rings={2} speed={0.9} className="text-brand" />
        <span className="text-sm text-muted-foreground">
          Generating preview…
        </span>
      </div>
    </div>
  );
};

export default OrbitLoaderDemo;
