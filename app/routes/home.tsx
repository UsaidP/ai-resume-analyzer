import Navbar from "../components/Navbar";
import type { Route } from "./+types/home";


export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar />
    <section className="main-section">
      <div className="page-heading">
        <h1>Find Your ATS Score & Resume Rating.</h1>
      </div>
    </section>

    {[
      {
        title: "Upload Your Resume",
        description:
          "Easily upload your resume in various formats including PDF, DOCX, and TXT. Our system supports multiple file types to ensure a seamless experience.",
        imageUrl: "/images/feature-upload.svg",
      }
    ]}
  </main>
}
