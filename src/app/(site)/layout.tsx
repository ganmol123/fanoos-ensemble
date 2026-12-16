import SiteHeader from "@/components/SiteHeader";

// Every page except /coming-soon gets the fixed social bar + nav.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
