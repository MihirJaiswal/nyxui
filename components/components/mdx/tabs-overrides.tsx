import Link from "@/components/i18n/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n/server";
import { SURFACE } from "@/components/global/surface";

export const stepOverrides = {
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
    <h3
      className={cn(
        "font-heading mt-8 scroll-m-20 text-xl font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  ),
  Steps: ({ ...props }) => (
    <div
      className="[&>h3]:step steps mb-12 overflow-visible pl-8 relative before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-linear-to-b before:from-transparent before:via-muted-foreground/50 before:to-transparent w-full max-w-full "
      {...props}
    />
  ),
};

export const tabsOverrides = {
  Tabs: ({ className, ...props }: React.ComponentProps<typeof Tabs>) => (
    <Tabs
      className={cn("relative mt-6 w-full overflow-x-auto", className)}
      {...props}
    />
  ),
  TabsList: ({
    className,
    ...props
  }: React.ComponentProps<typeof TabsList>) => (
    <TabsList className={cn("relative z-0", className)} {...props} />
  ),
  TabsTrigger: ({
    className,
    children,
    ...props
  }: React.ComponentProps<typeof TabsTrigger>) => (
    <TabsTrigger
      className={cn("z-10 shrink-0 px-3 font-sans", className)}
      {...props}
    >
      {children === "CLI" ? getT().docs.code.command : children}
    </TabsTrigger>
  ),
  TabsContent: ({
    className,
    ...props
  }: React.ComponentProps<typeof TabsContent>) => (
    <TabsContent
      className={cn(
        "relative [&_h3.font-heading]:text-base [&_h3.font-heading]:font-semibold",
        className,
      )}
      {...props}
    />
  ),
};

export const LinkedCard = ({
  className,
  ...props
}: React.ComponentProps<typeof Link>) => (
  <Link
    className={cn(
      "flex w-full flex-col items-center p-6 transition-colors hover:bg-well sm:p-10",
      SURFACE.block,
      className,
    )}
    {...props}
  />
);
