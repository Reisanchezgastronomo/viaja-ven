import Header from './Header';
import Footer from './Footer';

interface AppShellProps {
    children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
    return (
        <div className="min-h-screen flex flex-col bg-[#FFFCF8]">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
