import PortfolioClient from "@/components/PortfolioClient";
import { PROJECTS } from "@/data/projects";
import { getAllProjectImagesMap, getProfileImage } from "@/lib/project-images";

export default function HomePage() {
  const profileImage = getProfileImage();
  const imagesMap = getAllProjectImagesMap(PROJECTS.map((p) => p.slug));

  return (
    <PortfolioClient profileImage={profileImage} imagesMap={imagesMap} />
  );
}
