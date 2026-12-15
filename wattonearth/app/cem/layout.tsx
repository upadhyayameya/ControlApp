import { CemNav } from "@/components/cem/CemNav";

export default function CemLayout({ children }: LayoutProps<"/cem">) {
  return (
    <>
      <CemNav />
      {children}
    </>
  );
}
