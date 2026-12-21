import Button from "../common/Button";
export default function CallToAction() {
  return (
    <section className="mt-16 bg-mist px-6 py-16 text-center">
      <h2 className="text-3xl text-brand">
        Don't just find a destination. Find your people.
      </h2>
      <p className="my-5 text-muted">
        Discover travel companions who share your interests, travel style and
        sense of adventure.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button to="/mates">Find Travel Mates</Button>
        <Button outline to="/create-group">
          Create a Group
        </Button>
      </div>
    </section>
  );
}
