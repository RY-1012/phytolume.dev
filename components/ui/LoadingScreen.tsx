'use client';

export default function LoadingScreen() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#0a0e1a]">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-bio-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-bio-green text-lg">Initializing Ecosystem...</p>
        <p className="text-gray-400 text-sm mt-2">Loading 3D Environment</p>
      </div>
    </div>
  );
}
