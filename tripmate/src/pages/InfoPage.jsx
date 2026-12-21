import Button from "../components/common/Button";
import { info } from "../data/info";
export default function InfoPage({ slug }) {
  const [title, body, to, label] = info[slug];
  return (
    <section className="wrap-page max-w-2xl py-20">
      <h1>{title}</h1>
      <p className="my-6 leading-relaxed text-muted">{body}</p>
      <Button to={to || "/"}>{label || "Explore Trips"}</Button>
    </section>
  );
}
