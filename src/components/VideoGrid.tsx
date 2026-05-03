import { VideoCard } from "./VideoCard";

const VIDEOS = [
  {
    title:
      "SIDEMEN AMONG US: DRAFT MODE | DEJI & ETHAN BEHZ (THANOS, CANNIBAL, VAMPIRE)",
    channelName: "More Sidemen",
    viewCount: "45M Views",
    date: "3 days ago",
    thumbnail: "https://img.youtube.com/vi/ialgRAC-cns/maxresdefault.jpg",
    channelDP: "/channel_icon_1.jpg",
  },
  {
    title:
      "SIDEMEN AMONG US: DRAFT MODE | DEJI & ETHAN BEHZ (THANOS, CANNIBAL, VAMPIRE)",
    channelName: "More Sidemen",
    viewCount: "45M Views",
    date: "3 days ago",
    thumbnail: "/thumbnail_1.jpg",
    channelDP: "/channel_icon_1.jpg",
  },
  {
    title:
      "SIDEMEN AMONG US: DRAFT MODE | DEJI & ETHAN BEHZ (THANOS, CANNIBAL, VAMPIRE)",
    channelName: "More Sidemen",
    viewCount: "45M Views",
    date: "3 days ago",
    thumbnail: "/thumbnail_1.jpg",
    channelDP: "/channel_icon_1.jpg",
  },
  {
    title:
      "SIDEMEN AMONG US: DRAFT MODE | DEJI & ETHAN BEHZ (THANOS, CANNIBAL, VAMPIRE)",
    channelName: "More Sidemen",
    viewCount: "45M Views",
    date: "3 days ago",
    thumbnail: "/thumbnail_1.jpg",
    channelDP: "/channel_icon_1.jpg",
  },
  {
    title:
      "SIDEMEN AMONG US: DRAFT MODE | DEJI & ETHAN BEHZ (THANOS, CANNIBAL, VAMPIRE)",
    channelName: "More Sidemen",
    viewCount: "45M Views",
    date: "3 days ago",
    thumbnail: "/thumbnail_1.jpg",
    channelDP: "/channel_icon_1.jpg",
  },
  {
    title:
      "SIDEMEN AMONG US: DRAFT MODE | DEJI & ETHAN BEHZ (THANOS, CANNIBAL, VAMPIRE)",
    channelName: "More Sidemen",
    viewCount: "45M Views",
    date: "3 days ago",
    thumbnail: "/thumbnail_1.jpg",
    channelDP: "/channel_icon_1.jpg",
  },
];

export function VideoGrid(props: any) {
  return (
    <div
      className="m-8 grid grid-cols-1
     sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
      gap-4"
    >
      {VIDEOS.map((video) => (
        <VideoCard
          title={video.title}
          channelName={video.channelName}
          viewCount={video.viewCount}
          date={video.date}
          thumbnail={video.thumbnail}
          channelDP={video.channelDP}
        ></VideoCard>
      ))}
    </div>
  );
}
