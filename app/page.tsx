import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/ui/LoadingScreen';

// Dynamically import 3D scene to avoid SSR issues
const EcosystemScene = dynamic(() => import('@/components/ecosystem/EcosystemScene'), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <EcosystemScene />
      
      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
        <div className="container mx-auto h-full flex flex-col justify-between p-8 pointer-events-none">
          {/* Header */}
          <header className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-bio-green animate-glow">
                Phytolume.dev
              </h1>
              <p className="text-sm text-gray-400 mt-2">
                Living AI Portfolio Ecosystem
              </p>
            </div>
            <div className="text-right text-sm text-gray-400">
              <p>Real-time GitHub Integration</p>
              <p className="text-bio-blue">63 Contributions This Year</p>
            </div>
          </header>

          {/* Bottom Info */}
          <footer className="text-sm text-gray-400">
            <p className="mb-2">
              <span className="text-bio-green">●</span> Hover to explore organisms
              <span className="mx-4 text-bio-blue">●</span> Click to view details
              <span className="mx-4 text-bio-purple">●</span> Scroll to navigate
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
