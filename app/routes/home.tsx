import ResumeCard from "~/components/ResumeCard";
import { resumes } from "~/constants";
import type { Route } from "../../types/app/routes/+types/home";
import Navbar from "../components/Navbar";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar />
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Find Your ATS Score & Resume Rating.</h1>

          <h2>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam, dicta?
          </h2>
        </div>
        {resumes.length > 0 && (
          <div className="resumes-section overflow-hidden">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )
        }
      </section>

    </main>
  );
}
