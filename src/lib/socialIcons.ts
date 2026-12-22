import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import type { SocialPlatform } from "../types/portfolio";

export const getSocialIcon = (platformName: SocialPlatform): IconType => {
  switch (platformName) {
    case "github":
      return FaGithub;
    case "instagram":
      return FaInstagram;
    case "twitter":
      return FaSquareXTwitter;
    case "linkedin":
      return FaLinkedin;
  }
};
