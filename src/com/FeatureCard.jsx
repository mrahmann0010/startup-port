import { motion } from "framer-motion";

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <motion.div whileHover={{ y: -2 }} className="group">
      <div className="flex items-start gap-3 mb-1">
        {Icon && (
          <div className="w-5 h-5 mt-0.5 rounded-md bg-pine-50 flex items-center justify-center flex-shrink-0">
            <Icon size={11} className="text-pine-600" />
          </div>
        )}
        <h4 className="text-sm font-semibold text-zinc-900">{title}</h4>
      </div>
      <p className="text-sm text-zinc-500 leading-relaxed pl-8">
        {description}
      </p>
    </motion.div>
  );
}
