import Photo from "../common/Photo";
export default function TripGallery({ trip }) {
  return (
    <div className="my-7 grid h-[310px] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-3xl md:h-[440px] md:grid-cols-3">
      {[trip.coverImage, ...trip.gallery].map((src, i) => (
        <Photo
          key={src}
          src={src}
          alt={trip.destination + " view " + (i + 1)}
          className={
            "size-full object-cover " + (i ? "" : "col-span-2 md:row-span-2")
          }
        />
      ))}
    </div>
  );
}
