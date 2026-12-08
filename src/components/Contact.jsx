'use client';

import Link from 'next/link';
import { Mail, Github, Linkedin, Twitter, ArrowUpRight, Send } from 'lucide-react';

export default function Contact() {
  const contactLinks = [
    {
      label: 'Email',
      value: 'ashishk.codes@gmail.com',
      href: 'https://mail.google.com/mail/?view=cm&to=ashishk.codes@gmail.com',
      icon: Mail,
    },
    {
      label: 'GitHub',
      value: 'github.com/akrathor18',
      href: 'https://github.com/akrathor18',
      icon: Github,
    },
    {
      label: 'LinkedIn',
      value: '/in/ashishkumartech',
      href: 'https://www.linkedin.com/in/ashishkumartech',
      icon: Linkedin,
    },
    {
      label: 'Twitter',
      value: '@iam_ashish_dev',
      href: 'https://x.com/iam_ashish_dev',
      icon: Twitter,
    },
  ];

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="py-20 px-6 bg-background relative">
      {/* Section Separator Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      
      <div className="site-container max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Let&apos;s <span className="creative-accent">Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Contact me about developer roles or my projects.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {contactLinks.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <Link
                key={contact.label}
                target="_blank"
                rel="noopener noreferrer"
                href={contact.href}
                className="contact-card group"
              >
                <div className="flex items-start gap-4">
                  <IconComponent className="w-6 h-6 text-primary flex-shrink-0" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="text-sm sm:text-lg text-muted-foreground mb-1">
                      {contact.label}
                    </p>
                    <p className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300 break-all">
                      {contact.value}
                    </p>
                  </div>
                  <div className="text-primary">
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Direct Message */}
        <div className="contact-cta">
          <p className="text-muted-foreground mb-4">
            Email is the best way to reach me directly.
          </p>
          <a
            href="https://mail.google.com/mail/?view=cm&to=ashishk.codes@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center gap-2 justify-center w-fit px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 active:scale-95 "
          >
          <Send className="w-4 h-4" aria-hidden="true" />
            Send me an Email
          </a>
        </div>
      </div>

      {/* Section Separator Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/20 to-transparent"></div>
    </section>
  );
}
