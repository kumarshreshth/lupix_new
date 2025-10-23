function VideoSection() {
  const links = [
    "https://www.youtube.com/embed/QuqEvYVMJoc?si=Pcbn1Ip_lELRkx5N&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=0",
    "https://www.youtube.com/embed/G2F35fXz40M?si=3saX89lWrKq-4Q5l&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=0",
    "https://www.youtube.com/embed/QuqEvYVMJoc?si=Pcbn1Ip_lELRkx5N&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=0",
  ];
  return (
    <div className="mt-20 px-20 h-[500px] py-10">
      <div className="grid grid-cols-3 gap-8 h-full">
        {links.map((items, index) => (
          <iframe
            key={index}
            className="w-full h-full"
            src={items}
            title="videoplayer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ))}
      </div>
    </div>
  );
}

export default VideoSection;
