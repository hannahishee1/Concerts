import { ui } from "@/lib/ui-classes";

type AppCardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  bodyClassName?: string;
};

export default function AppCard({
  children,
  className = "",
  hover = false,
  bodyClassName = "",
}: AppCardProps) {
  return (
    <div
      className={`card bg-base-100 rounded-2xl shadow-lg border border-base-300/80 ${
        hover
          ? "hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 motion-safe:transition-transform"
          : "transition-shadow duration-200"
      } ${className}`}
    >
      <div className={`card-body ${ui.cardBody} ${bodyClassName}`}>{children}</div>
    </div>
  );
}
