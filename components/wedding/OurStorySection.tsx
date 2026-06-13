"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Sparkles, Gem } from "lucide-react";
import Image from "next/image";

const stories = [
  {
    icon: Sparkles,
    title: "How We Met",
    date: "2079",
    description:
      "In the midst of hectic university days filled with exams, deadlines, and assignments, we were both too shy to express much Yet, there seemed to be an invisible thread connecting us. He was a writer, and I was an eager reader. I genuinely enjoyed the stories he wrote, and through them, we slowly began to know each other. Little by little, we started sharing our thoughts, experiences, and pieces of our lives. What began as a simple friendship gradually grew into something deeper, and before long, we realized we meant more to each other than just friends. That's when we decided to take our relationship to the next level.",
    image: "/images/how-we-met.jpg",
  },
  {
    icon: Heart,
    title: "Journey So Far",
    date: "2079 - 2083",
    description:
      "Today, we stand on the verge of a beautiful new chapter together. Life has taken us on different paths, with different dreams, careers, and even different countries, yet our bond has only grown stronger with time. No matter how far apart we were, we always found our way back to each other. Choosing to love one another across distances, time zones, and the challenges of everyday life was never easy, but it was always worth it. Through every late-night conversation, every moment of uncertainty, and every milestone, we remained each other's constant source of comfort and strength.No matter how emotional I became, he was always there to listen, support, and reassure me. And no matter how demanding life or work became for him, we always made time for each other. We learned to grow together, support each other's dreams, and navigate life's challenges as a team. Now, as we prepare to get married in just a few days, I look back with gratitude at everything that brought us here. What began as a quiet friendship has grown into a love built on trust, patience, understanding, and unwavering commitment. Through every distance and every challenge, we chose each other.",
    image: "/images/journey.jpg",
  },
  {
    icon: Gem,
    title: "The Proposal",
    date: "Jestha 24 2083",
    description:
      "It was a beautiful evening. I had just arrived in Nepal, and the very next day my sisters and he planned a surprise birthday celebration for me. The surprise was accidentally revealed beforehand, so I already knew something was coming, but that didn't make it any less special. We spent the evening enjoying a barbecue, cutting my birthday cake, and watching a breathtaking sunset. The weather was magical—it was lightly raining, yet the sky remained beautiful. We were far away from the city, surrounded by nature. Above us were the stars and the moon shining brightly, while below us the city lights sparkled in the distance. As we celebrated under the night sky, something happened that I never expected. Right after we cut the cake, he proposed to me. I was completely surprised and overwhelmed with happiness. I had never imagined that moment would come, especially in such a perfect setting. Since then, our birthdays have become even more meaningful. On his birthday, Jestha 7, we went on our very first date. Then, on my birthday, Jestha 24, he proposed to me. Now, our birthdays are not only celebrations of our lives but also reminders of the beautiful milestones we share together. We are incredibly grateful and happier than ever as we continue this journey of life together. ❤️",
    image: "/images/proposal.jpg",
  },
];

export function OurStorySection() {
  return (
    <section
      id="story"
      className="py-20 sm:py-32 bg-ivory relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 mandala-bg opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 sm:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
            Our Love Story
          </p>
          <h2 className="font-[var(--font-display)] text-4xl sm:text-6xl text-maroon mb-4">
            How It All Began
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold" />
            <Heart className="w-5 h-5 text-gold fill-gold" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold" />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0 hidden lg:block" />

          {/* Story cards */}
          {stories.map((story, index) => (
            <StoryCard key={story.title} story={story} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface StoryCardProps {
  story: (typeof stories)[number];
  index: number;
}

function StoryCard({ story, index }: StoryCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;
  const Icon = story.icon;

  return (
    <motion.div
      ref={ref}
      className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 mb-16 lg:mb-24 last:mb-0 ${
        isEven ? "" : "lg:flex-row-reverse"
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {/* Timeline dot */}
      <motion.div
        className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-ivory border-4 border-gold rounded-full items-center justify-center z-10 shadow-lg"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Icon className="w-5 h-5 text-gold" />
      </motion.div>

      {/* Image side */}
      <motion.div
        className={`w-full lg:w-1/2 ${isEven ? "lg:pr-16" : "lg:pl-16"}`}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={
          isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }
        }
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
          <Image
            src={story.image}
            alt={story.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Decorative frame */}
          <div className="absolute inset-3 border-2 border-gold/40 rounded-xl pointer-events-none" />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-maroon/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </motion.div>

      {/* Content side */}
      <motion.div
        className={`w-full lg:w-1/2 ${isEven ? "lg:pl-16 lg:text-left" : "lg:pr-16 lg:text-right"}`}
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        animate={
          isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }
        }
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {/* Mobile icon */}
        <div className="flex lg:hidden items-center justify-center w-12 h-12 bg-gold/10 rounded-full mb-4 mx-auto">
          <Icon className="w-6 h-6 text-gold" />
        </div>

        <span className="inline-block px-4 py-1 bg-gold/10 rounded-full text-gold text-sm mb-4">
          {story.date}
        </span>
        <h3 className="font-[var(--font-display)] text-3xl sm:text-4xl text-maroon mb-4">
          {story.title}
        </h3>
        <p className="whitespace-pre-line text-maroon/70 leading-relaxed text-center lg:text-left">
          {story.description}
        </p>

        {/* Decorative element */}
        <div
          className={`flex items-center gap-2 mt-6 ${isEven ? "" : "lg:justify-end"} justify-center lg:justify-start`}
        >
          <div className="w-8 h-px bg-gold" />
          <Heart className="w-3 h-3 text-gold fill-gold" />
          <div className="w-8 h-px bg-gold" />
        </div>
      </motion.div>
    </motion.div>
  );
}
