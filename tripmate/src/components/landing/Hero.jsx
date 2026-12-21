import SearchBar from "./SearchBar";
import hills from "../../assets/hills.svg";
export default function Hero(props) {
  return (
    <section className="relative isolate bg-[#f3f7f1] py-5 text-center md:pb-10 md:pt-11">
      <img
        alt=""
        src={hills}
        className="absolute inset-x-0 bottom-0 -z-10 h-48 w-full md:h-full"
      />
      <div className="wrap-page">
        <h1 className="text-[30px] leading-tight font-extrabold tracking-[-.045em] text-brand md:text-[clamp(38px,3.55vw,56px)]">
          Where's your next adventure?
        </h1>
        <p className="mt-2 text-sm md:mt-2.5 text-[#495e53] md:text-lg">
          Discover new places, find your people, and travel together.
        </p>
        <SearchBar {...props} />
      </div>
    </section>
  );
}
