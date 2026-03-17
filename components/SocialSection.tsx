'use client';

import { motion } from 'framer-motion';
import { Instagram, Music2, Twitter, Youtube } from 'lucide-react';
import { creator } from '@/data/creator';

const iconMap = {
  youtube: Youtube,
  instagram: Instagram,
  tiktok: Music2,
  twitter: Twitter
};

export default function SocialSection() {
  return (
    <section id="contact" className="section-spacing border-t border-[#1A1A1A]">
      <div className="section-shell text-center">
        <p className="section-label">Contact</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-font text-5xl md:text-6xl"
        >
          Connect
        </motion.h2>
        <div className="mt-10 flex items-center justify-center gap-6 md:gap-8">
          {creator.socials.map((social, index) => {
            const Icon = iconMap[social.icon as keyof typeof iconMap] ?? Twitter;

            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.08 }}
                className="rounded-full border border-[#1A1A1A] p-4 text-[#BFBFBF] transition hover:border-white hover:text-white md:p-5"
                aria-label={social.name}
              >
                <Icon size={30} />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
