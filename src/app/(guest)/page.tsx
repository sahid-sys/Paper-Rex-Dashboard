import type { Metadata } from "next";
import LandingWelcome from "@/components/landing/LandingWelcome";

export const metadata: Metadata = {
    title: "Beranda | Valorant Tournament Analytics",
    description: "Portal analitik turnamen Valorant",
};

export default function WelcomeLandingPage() {
    return <LandingWelcome />;
}
