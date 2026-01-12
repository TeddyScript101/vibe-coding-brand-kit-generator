'use client';

import React from 'react';
import { useBrand } from '@/hooks/useBrand';
import { Zap, Shield, BarChart3 } from 'lucide-react';

export const DummyFeatures = () => {
    const { brand } = useBrand();

    const features = [
        {
            icon: <Zap className="w-6 h-6" />,
            title: 'Lightning Fast',
            desc: 'Optimized for speed and performance across all devices and platforms.'
        },
        {
            icon: <Shield className="w-6 h-6" />,
            title: 'Secure by Design',
            desc: 'Enterprise-grade security features built-in from the ground up.'
        },
        {
            icon: <BarChart3 className="w-6 h-6" />,
            title: 'Real-time Analytics',
            desc: 'Track your growth with detailed insights and customizable reports.'
        }
    ];

    return (
        <div
            className="py-20 px-6"
            style={{ backgroundColor: brand.palette.surface.hex }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="p-8 rounded-2xl transition-transform hover:-translate-y-1 shadow-sm"
                            style={{
                                backgroundColor: brand.palette.background.hex,
                            }}
                        >
                            <div
                                className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                                style={{
                                    backgroundColor: `${brand.palette.primary.hex}15`, // 10% opacity
                                    color: brand.palette.primary.hex
                                }}
                            >
                                {feature.icon}
                            </div>
                            <h3
                                className="text-xl font-bold mb-3"
                                style={{
                                    color: brand.palette.text.hex,
                                    fontFamily: brand.fonts.heading
                                }}
                            >
                                {feature.title}
                            </h3>
                            <p
                                className="text-sm opacity-70 leading-relaxed"
                                style={{
                                    color: brand.palette.text.hex,
                                    fontFamily: brand.fonts.body
                                }}
                            >
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
