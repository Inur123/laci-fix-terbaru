import { ErrorView } from "@/components/features/error/error-view";

export default function Forbidden() {
  return <ErrorView kind={403} />;
}
