'use client';

import { Code2, Layers, SnowflakeIcon, Zap } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function AboutSection() {
    const { t } = useTranslation()
    const roles = [t('about.typed.role1'), t('about.typed.role4'), t('about.typed.role2'), t('about.typed.role3')];
    const [currentRole, setCurrentRole] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRole((prev) => (prev + 1) % roles.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const features = [
        {
            icon: Code2,
            title: t('about.features.cleanCode.title'),
            description: t('about.features.cleanCode.description')
        },
        {
            icon: Layers,
            title: t('about.features.modernUi.title'),
            description: t('about.features.modernUi.description')
        },
        {
            icon: Zap,
            title: t('about.features.performance.title'),
            description: t('about.features.performance.description')
        }
    ]

    return (
        <section id="about" className="relative min-h-screen overflow-hidden flex items-center py-20">
            {/* Gradient accent */}
            <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-80 h-60 rounded-full blur-3xl bg-primary/10" />

            <div className="relative z-10 w-[90%] max-w-3xl mx-auto">

                {/* Header */}
                <div data-aos="fade-up" className="flex flex-col items-center justify-center text-center space-y-6 mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-md border border-border">
                        {t('about.badge')}
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight text-text max-w-2xl">
                        {t('about.titlePrefix')} <span className='text-primary'>{t("about.name")}</span>
                        <br />
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={currentRole}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="inline-block mt-5"
                            >
                                {roles[currentRole]}
                            </motion.span>
                        </AnimatePresence>
                    </h2>

                    <p className="space-y-4 max-w-2xl text-gray-300 text-base leading-relaxed">
                        {t('about.p')}
                    </p>
                </div>

                {/* Feature Cards */}
                <div data-aos="fade-down" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {features.map((feature) => {
                        const Icon = feature.icon
                        return (
                            <div
                                key={feature.title}
                                className="border border-border rounded-lg p-6 bg-primary/5 flex flex-col items-center text-center space-y-4 hover:bg-primary/10 transition-colors"
                            >
                                <Icon className="w-8 h-8 text-primary" />
                                <h3 className="text-primary font-semibold text-lg">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        )
                    })}
                </div>

            </div>
            <div className='absolute w-full px-10 bottom-5 sm:bottom-12 flex justify-between items-center'>
                <SnowflakeIcon className='size-10 sm:size-15 animate-bounce   ' />
                <SnowflakeIcon className='size-10 sm:size-15 animate-bounce   ' />
            </div>
        </section>
    );
}