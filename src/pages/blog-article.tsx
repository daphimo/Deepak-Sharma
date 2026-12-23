import { useParams } from "react-router-dom";
import BlogContent from "../components/blog/BlogContent";
import OversizedClosingFooter from "../components/OversizedClosingFooter";

export default function BlogArticlePage() {
  const { slug = "" } = useParams<{ slug: string }>();
  return <div className="min-h-screen bg-[#0b0c0b] text-white"><BlogContent slug={slug} /><OversizedClosingFooter /></div>;
}
