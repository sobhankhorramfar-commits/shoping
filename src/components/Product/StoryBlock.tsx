import { motion } from "framer-motion";
import { StorySection } from "@/services/productStoryApi";

interface StoryBlockProps {
  section: StorySection;
  index: number;
}

const StoryBlock = ({ section, index }: StoryBlockProps) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.2,
        duration: 0.6,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: index * 0.2 + 0.2,
        duration: 0.8,
      },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: index * 0.2 + 0.3 + i * 0.1,
        duration: 0.4,
      },
    }),
  };

  const getBackgroundColor = () => {
    switch (section.type) {
      case "inspiration":
        return "bg-gradient-to-br from-[hsl(var(--rose-gold-mist)/0.1)] to-[hsl(var(--champagne-blush)/0.1)]";
      case "ingredients":
        return "bg-gradient-to-br from-[hsl(var(--champagne-blush)/0.1)] to-[hsl(var(--silky-peach)/0.1)]";
      case "usage":
        return "bg-gradient-to-br from-[hsl(var(--deep-berry)/0.1)] to-[hsl(var(--rose-gold-mist)/0.1)]";
      case "suitability":
        return "bg-gradient-to-br from-[hsl(var(--velvet-mauve)/0.1)] to-[hsl(var(--champagne-blush)/0.1)]";
      case "sustainability":
        return "bg-gradient-to-br from-[hsl(var(--silky-peach)/0.1)] to-[hsl(var(--rose-gold-mist)/0.1)]";
      default:
        return "bg-background/50";
    }
  };

  const getBorderColor = () => {
    switch (section.type) {
      case "inspiration":
        return "border-[hsl(var(--rose-gold-mist)/0.3)]";
      case "ingredients":
        return "border-[hsl(var(--champagne-blush)/0.3)]";
      case "usage":
        return "border-[hsl(var(--deep-berry)/0.3)]";
      case "suitability":
        return "border-[hsl(var(--velvet-mauve)/0.3)]";
      case "sustainability":
        return "border-[hsl(var(--silky-peach)/0.3)]";
      default:
        return "border-border/40";
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`rounded-xl border ${getBorderColor()} ${getBackgroundColor()} p-6 md:p-8 space-y-4`}
    >
      {/* Header */}
      <motion.div variants={textVariants} className="space-y-2">
        <h3 className="text-lg md:text-xl font-semibold text-right">
          {section.title}
        </h3>
        <p className="text-sm md:text-base text-muted-foreground text-right leading-relaxed">
          {section.content}
        </p>
      </motion.div>

      {/* Media */}
      {section.media && (
        <motion.div
          variants={textVariants}
          className="rounded-lg overflow-hidden"
        >
          <img
            src={section.media}
            alt={section.title}
            className="w-full h-auto object-cover"
          />
        </motion.div>
      )}

      {/* Badges */}
      {section.badges && section.badges.length > 0 && (
        <motion.div className="flex flex-wrap gap-2 justify-end">
          {section.badges.map((badge, i) => (
            <motion.div
              key={badge.id}
              custom={i}
              variants={badgeVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                badge.color === "rose"
                  ? "bg-[hsl(var(--rose-gold-mist)/0.1)] border-[hsl(var(--rose-gold-mist)/0.3)] text-[hsl(var(--rose-gold-mist))]"
                  : badge.color === "champagne"
                    ? "bg-[hsl(var(--champagne-blush)/0.1)] border-[hsl(var(--champagne-blush)/0.3)] text-[hsl(var(--champagne-blush))]"
                    : "bg-[hsl(var(--deep-berry)/0.1)] border-[hsl(var(--deep-berry)/0.3)] text-[hsl(var(--deep-berry))]"
              }`}
            >
              {badge.label}
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Steps */}
      {section.steps && section.steps.length > 0 && (
        <motion.div className="space-y-3 pt-4 border-t border-border/20">
          {section.steps.map((step, i) => (
            <motion.div
              key={step.number}
              custom={i}
              variants={badgeVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex gap-4 items-start text-right"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[hsl(var(--rose-gold-mist)/0.2)] flex items-center justify-center text-lg">
                {step.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">{step.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default StoryBlock;
