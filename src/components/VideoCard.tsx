export function VideoCard(props: any) {
  return (
    <div>
      <img src={props.thumbnail} className="grid-span-2 rounded-xl"></img>
      <div className="grid grid-cols-12 p-3">
        <div className="col-span-1 pt-1">
          <img src={props.channelDP} className=" rounded-full"></img>
        </div>
        <div className="col-span-10 pl-2">
          <h1 className="w-fit text-sm font-semibold">{props.title}</h1>
          <h5>{props.channelName}</h5>
          <div className="flex justify-start text-gray-400 text-sm">
            <h6>{props.viewCount}</h6>
            <h6 className="px-2"> | </h6>
            <h6 className="">{props.date}</h6>
          </div>
        </div>
      </div>
    </div>
  );
}
