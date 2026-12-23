import BlogHeader from "../components/blog/BlogHeader";
import BlogList from "../components/blog/BlogList";
import blogsData from "../data/blogs.json";
import { isBlogEntry, type BlogEntry } from "../components/blog/blog-types";
import OversizedClosingFooter from "../components/OversizedClosingFooter";

const blogs = blogsData.filter(isBlogEntry) as BlogEntry[];

export default function MainBlog() {
  return <main className="min-h-screen bg-[#121311] text-white"><BlogHeader /><BlogList blogs={blogs} /><OversizedClosingFooter disableHover /></main>;
}

