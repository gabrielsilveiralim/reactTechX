import { FiGithub } from "react-icons/fi";
import { TbFileDownload } from "react-icons/tb";
import { TfiEmail } from "react-icons/tfi";
import { FaLinkedinIn } from "react-icons/fa";

export const contactLinks = [
  {
    label: "GitHub",
    href: "https://github.com/gabrielsilveiralim",
    icon: FiGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/gabrielsilveiralim",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:gabrielcompt3@gmail.com",
    icon: TfiEmail,
    external: false,
  },
  {
    label: "CurrÃ­culo",
    href: "https://drive.google.com/file/d/1ZXgZR1LlXeeGuzbDOQtJvt4zjAS1ayEV/view?usp=drive_link",
    icon: TbFileDownload,
    external: true,
  },
];

export default contactLinks;
