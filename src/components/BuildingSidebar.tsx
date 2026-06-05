import { X, Heart, Star } from "lucide-react";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

// 企画データの型定義
type EventStatus = "公開中" | "休止中" | "公開終了";
type EventFormat = "参加型" | "展示型";
type EventLocation = "教室企画" | "模擬店";

type EventData = {
  id: number;
  name: string;
  organizer: string;
  status: EventStatus;
  format: EventFormat;
  location: EventLocation;
  room: string; // 実施場所（教室名など）を追加
  imageUrl?: string;
};

// ダミーデータに room を追加
const dummyEvents: EventData[] = [
  {
    id: 1,
    name: "メタバース体験会",
    organizer: "メタバース研究会",
    status: "公開中",
    format: "参加型",
    location: "教室企画",
    room: "B202",
  },
  {
    id: 2,
    name: "早押しクイズ体験会",
    organizer: "クイズ研究会",
    status: "休止中",
    format: "参加型",
    location: "模擬店",
    room: "B103",
  },
  {
    id: 3,
    name: "ハイブリッドロケット機体展示",
    organizer: "FROM THE EARTH",
    status: "公開中",
    format: "展示型",
    location: "教室企画",
    room: "B棟2階 自習室",
  },
];

export default function BuildingSidebar({ isOpen, onClose }: SidebarProps) {
  const getStatusConfig = (status: EventStatus) => {
    switch (status) {
      case "公開中":
        return "bg-teal-500 text-white";
      case "休止中":
      case "公開終了":
        return "bg-gray-400 text-white";
    }
  };

  return (
    <>
      {/* 背景の暗幕 */}
      <div
        className={`fixed inset-0 bg-black/20 transition-opacity duration-300 z-40 md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* サイドバー本体 */}
      <div
        className={`fixed top-6 right-6 h-full w-full md:w-[420px] bg-white/65 backdrop-blur-sm border-l border-white/40 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto rounded-l-lg ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6">
          {/* ヘッダー */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">B棟企画</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-200/50 transition-colors"
            >
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          {/* 企画リスト */}
          <div className="flex flex-col">
            {dummyEvents.map((event) => (
              <div
                key={event.id}
                className="flex gap-4 py-5 border-b border-slate-200/60 last:border-0 group cursor-pointer"
              >
                {/* 左側: サムネイル画像 */}
                <div className="w-20 h-20 bg-slate-100 rounded-xl flex-shrink-0 border border-slate-200 overflow-hidden flex items-center justify-center">
                  {event.imageUrl ? (
                    <img
                      src={event.imageUrl}
                      alt={event.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-slate-400 font-medium">No Image</span>
                  )}
                </div>

                {/* 中央: 情報エリア */}
                <div className="flex-1 flex flex-col justify-start">
                  {/* タグエリア */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${getStatusConfig(
                        event.status
                      )}`}
                    >
                      {event.status === "公開中" && (
                        <Star className="w-3 h-3 mr-1 fill-current" />
                      )}
                      {event.status}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-200 text-slate-600">
                      {event.format}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-200 text-slate-600">
                      {event.location}
                    </span>
                  </div>

                  {/* タイトルと主催者 */}
                  <h3 className="text-base font-bold text-slate-800 leading-tight mb-1 group-hover:text-teal-600 transition-colors">
                    {event.name}
                  </h3>
                  <p className="text-xs text-slate-500 mb-2">{event.organizer}</p>

                  {/* 実施場所 (追加部分) */}
                  <div className="flex items-center text-sm font-bold text-slate-700 mt-auto">
                    {/* 画像に近いデザインのカスタムSVGアイコン */}
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 mr-1 text-[#4a3623]" /* 画像に近い焦げ茶色を指定 */
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    {event.room}
                  </div>
                </div>

                {/* 右側: お気に入りボタン */}
                <div className="flex items-center justify-center flex-shrink-0 pl-2">
                  <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-teal-600 hover:bg-slate-200 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}