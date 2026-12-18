import { ErrorView } from "@/components/features/error/error-view";

export default function Unauthorized() {
  return <ErrorView kind={401} />;
}
