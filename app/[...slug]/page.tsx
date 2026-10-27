import { AlgoYolApp } from "../ui/AlgoYolApp";

// Every screen (roadmap, unit, profile, ...) has its own real URL, set
// client-side via history.pushState. This catch-all serves a direct visit or
// a refresh on one of them, and hands the app the path so the server renders
// that screen rather than a spinner.
export default async function CatchAll({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  return <AlgoYolApp path={"/" + slug.map(encodeURIComponent).join("/")} />;
}
