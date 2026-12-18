import { ErrorView } from "@/components/features/error/error-view";

export default function NotFound() {
  return <ErrorView kind={404} />;
}
