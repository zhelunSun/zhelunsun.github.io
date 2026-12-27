import Image from "next/image";
import { profile } from "@/data/profile";
import { sitePresentation } from "@/data/site-presentation";

export default function Hero() {
  return (
    <section id="about" className="section-container intro-block">
      <Image src={sitePresentation.portraitPath} alt={profile.name}
        width={172} height={172} className="portrait" priority />
      <div>
        <h1>{profile.name} <span lang="zh">{profile.nameChinese}</span></h1>
        <p className="affiliation">{profile.title} at {profile.affiliation}<span className="hidden sm:inline"> · {profile.location}</span></p>
        <p className="research-interest">{profile.bio}</p>
        <div className="work-links">
          <a href={profile.social.github}>GitHub</a>
          <a href={profile.social.scholar}>Google Scholar</a>
          <a href={profile.social.email}>Email</a>
        </div>
      </div>
    </section>
  );
}
