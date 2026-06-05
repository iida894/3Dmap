"use client";

import { useState } from "react";
import MapboxMap from "@/components/MapboxMap";
import BuildingSidebar from "@/components/BuildingSidebar";
export default function FestivalMapPage() {
  // サイドバーの開閉状態を管理するState
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // マップ上の建物がクリックされた時に発火する関数
  const handleBuildingClick = () => {
    setIsSidebarOpen(true);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-900">
      {/* マップコンポーネントにonClick関数を渡す */}
      <MapboxMap onBuildingClick={handleBuildingClick} />
      
      {/* サイドバーコンポーネント */}
      <BuildingSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </div>
  );
}