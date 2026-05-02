export default function GuestRootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-dvh bg-[#0F0F13] text-white font-poppins antialiased">
            {children}
        </div>
    );
}
