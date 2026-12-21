import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";
export default function NotFoundPage() {
  return (
    <EmptyState title="We couldn’t find this page">
      <Button to="/">Back to Explore</Button>
    </EmptyState>
  );
}
