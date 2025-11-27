import { motion } from "framer-motion";
import { TimelineEvent } from "@/services/brandMagazineApi";

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline = ({ events }: TimelineProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="space-y-12"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center space-y-3"
      >
        <h2 className="text-3xl md:text-4xl font-playfair font-bold">
          تاریخچهٔ برند
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          سفری از گذشته تا حال
        </p>
      </motion.div>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-8 relative"
      >
        {/* Vertical Line */}
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[hsl(var(--rose-gold-mist))] via-[hsl(var(--champagne-blush))] to-transparent md:left-1/2 md:right-auto" />

        {events.map((event, index) => (
          <motion.div
            key={event.id}
            variants={itemVariants}
            className={`relative flex gap-6 md:gap-0 ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Content */}
            <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}>
              <motion.div
                className="p-6 rounded-lg bg-gradient-to-br from-[hsl(var(--rose-gold-mist)/0.1)] to-[hsl(var(--champagne-blush)/0.1)] border border-[hsl(var(--rose-gold-mist)/0.3)]"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl font-bold text-[hsl(var(--rose-gold-mist))]">
                    {event.year}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {event.description}
                </p>
              </motion.div>
            </div>

            {/* Center Dot */}
            <motion.div
              className="absolute right-0 top-6 w-4 h-4 rounded-full bg-[hsl(var(--rose-gold-mist))] border-4 border-background md:left-1/2 md:right-auto md:-translate-x-1/2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: index * 0.2 + 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.3 }}
            />

            {/* Image (if available) */}
            {event.image && (
              <div className="hidden md:flex flex-1 items-center">
                <motion.img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-32 object-cover rounded-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                />
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Timeline;
