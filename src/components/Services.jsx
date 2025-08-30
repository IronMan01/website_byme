import React from "react";
import assets from "../assets/assets";
import Title from "./Title";
import ServiceCard from "./ServiceCard";
import { motion } from "motion/react";

const Services = () => {
    const whatWeDo =
        "We create data-driven digital marketing solutions — advertising, content marketing, social media management, and SEO — to attract, engage, and convert customers.";

    const ServicesData = [
        {
            title: "Advertising",
            description:
                "Strategy-driven ad campaigns (PPC, display, programmatic) to boost awareness and conversions.",
            icon: assets.ads_icon,
        },
        {
            title: "Content Marketing",
            description:
                "Create and distribute valuable, relevant content (blogs, videos, guides, newsletters) to attract, engage, and retain your audience and drive profitable action.",
            icon: assets.marketing_icon,
        },
        {
            title: "Social Media Management",
            description:
                "Grow communities and engagement with platform-specific strategies, content calendars, and analytics.",
            icon: assets.social_icon,
        },
        {
            title: "SEO & Analytics",
            description:
                "Improve organic visibility and measure performance with on-page SEO, technical fixes, and data-driven reporting.",
            icon: assets.content_icon,
        },
    ];
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            id="services"
            className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
        >
            <img
                src={assets.bgImage2}
                alt=""
                className="absolute -top-110 -left-70 -z-1 dark:hidden"
            />
            <Title title="Our Services" desc={whatWeDo} />
            <div className="flex flex-col md:grid grid-cols-2">
                {ServicesData.map((service, index) => (
                    <ServiceCard key={index} service={service} index={index} />
                ))}
            </div>
        </motion.div>
    );
};

export default Services;
