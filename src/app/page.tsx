import PortfolioClient from "@/components/PortfolioClient";
import { VOLUNTEERING } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import {
  getAllProjectImagesMap,
  getProfileImage,
  getVolunteeringImagesMap,
} from "@/lib/project-images";

export default function HomePage() {
  const profileImage = getProfileImage();
  const imagesMap = getAllProjectImagesMap(PROJECTS.map((p) => p.slug));
  const volunteeringImagesMap = getVolunteeringImagesMap(
    VOLUNTEERING.map((v) => v.slug)
  );

  return (
    <PortfolioClient
      profileImage={profileImage}
      imagesMap={imagesMap}
      volunteeringImagesMap={volunteeringImagesMap}
    />
  );
}
