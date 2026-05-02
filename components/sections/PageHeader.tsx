import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-primary pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-clash font-bold text-white mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl text-white/60 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
