import Image from "next/image";

interface Props {
    className?: string;
}

export default function ApplicationLogo({ className }: Props) {
    return (
        <Image
            src="/logo.png"
            alt="Valorant Analytics Logo"
            width={100}
            height={100}
            className={className}
            priority
        />
    );
}
