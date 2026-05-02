import type { Metadata } from "next";
import EconomyOverviewContent from "@/components/economy-overview/EconomyOverviewContent";

export const metadata: Metadata = {
    title: "Economy Overview | Valorant Analytics",
};

export default function EconomyOverviewPage() {
    return <EconomyOverviewContent />;
}
