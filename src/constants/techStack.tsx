import {
  SiC,
  SiExpress,
  SiJira,
  SiMongodb,
  SiMui,
  SiNestjs,
  SiPhp,
  SiPostman,
  SiRedux,
  SiStorybook,
  SiAutocad,SiEnterprisedb,SiCanva
} from "react-icons/si";
import { GrOracle } from "react-icons/gr";
import { MdOutlineAccessTimeFilled,MdLeaderboard,MdAttachMoney,MdOutlineInventory,MdOutlineManageAccounts } from "react-icons/md";
import { FaRegLightbulb,FaRegFileExcel,FaRegFileWord } from "react-icons/fa";
import { AiOutlineFilePpt } from "react-icons/ai";
import { RiSkull2Line } from "react-icons/ri";
import { GiTeamIdea } from "react-icons/gi";
import { TbBrandCpp, TbBrandMysql,TbBrandGoogleBigQuery  } from "react-icons/tb";
import {
  FaBootstrap,
  FaGithub,
  FaHtml5,
  FaJs,
  FaLaravel,
  FaNodeJs,
  FaReact,
  FaSlack,
} from "react-icons/fa";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { IoLogoCss3 } from "react-icons/io";
import { BiLogoPostgresql } from "react-icons/bi";

// Professional Frontend, Backend & Tools stack
export const techStack: any = [
  {
    id: 1,
    name: "Soft Skills",
    description:
      "",
    children: [
      {
        id: 1,
        name: "Leadership",
        icon: <MdLeaderboard className="text-4xl" />,
        type: "markup",
      },
      {
        id: 2,
        name: "Teamwork",
        icon: <GiTeamIdea className="text-4xl" />,
        type: "style",
      },
      {
        id: 3,
        name: "Problem-Solving",
        icon: <TbBrandGoogleBigQuery className="text-4xl" />,
        type: "language",
      },
      {
        id: 4,
        name: "Time Management",
        icon: <MdOutlineAccessTimeFilled className="text-4xl" />,
        type: "framework",
      },
      {
        id: 5,
        name: "Critical Thinking",
        icon: <FaRegLightbulb className="text-4xl" />,
        type: "framework",
      }
    ],
  },
  {
    id: 2,
    name: "Core Skills",
    description: "Technologies for server-side development and databases",
    children: [
      {
        id: 1,
        name: "Project Management",
        icon: <MdOutlineManageAccounts  className="text-4xl" />,
        type: "runtime",
      },
      {
        id: 2,
        name: "Risk Management",
        icon: <RiSkull2Line className="text-4xl" />,
        type: "framework",
      },
      {
        id: 3,
        name: "Analytical Thinking",
        icon: <FaRegLightbulb className="text-4xl" />,
        type: "framework",
      },
      {
        id: 4,
        name: "Procurement Mgmt.",
        icon: <MdOutlineInventory className="text-4xl" />,
        type: "framework",
      },
      {
        id: 5,
        name: "Cost Management",
        icon: <MdAttachMoney className="text-4xl" />,
        type: "database",
      }
    ],
  },
  {
    id: 3,
    name: "Tools & Others",
    description:
      "",
    children: [
      {
        id: 1,
        name: "AutoCAD",
        icon: <SiAutocad className="text-4xl" />,
        type: "state management",
      },
      {
        id: 2,
        name: "Oracle Primavera P6",
        icon: <GrOracle className="text-4xl" />,
        type: "version control",
      },
      {
        id: 3,
        name: "ERP",
        icon: <SiEnterprisedb className="text-4xl" />,
        type: "UI documentation",
      },
      {
        id: 4,
        name: "MS Excel",
        icon: <FaRegFileExcel className="text-4xl" />,
        type: "project management",
      },
      {
        id: 5,
        name: "MS Word",
        icon: <FaRegFileWord  className="text-4xl" />,
        type: "team communication",
      },
      {
        id: 6,
        name: "MS PowerPoint",
        icon: <AiOutlineFilePpt className="text-4xl" />,
        type: "API testing",
      },
      {
        id: 7,
        name: "Canva",
        icon: <SiCanva className="text-4xl" />,
        type: "API testing",
      },
    ],
  },
];
