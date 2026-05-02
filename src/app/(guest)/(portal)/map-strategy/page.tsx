import type { Metadata } from "next";
import MapStrategyContent from "@/components/map-strategy/MapStrategyContent";

export const metadata: Metadata = {
    title: "Map Strategy | Valorant Analytics",
};

export default function MapStrategyPage() {
    return <MapStrategyContent />;
}
