import { projectList } from "@/constants/project";
import React from "react";
import CustomCursor from "../common/LigitingCursor";
import Card from "../ui/Card";
import Link from "next/link";

const ProjectCard = () => {
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 px-32">
        {/* <CustomCursor/> */}
        {projectList.map((project, idx) => (
          <Card key={idx} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
