import { File, Send } from "lucide-react";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Footer = () => {
  return (
    <div className="flex justify-between p-5 bg-white fixed w-full bottom-0 left-0 z-50">
      <div className="text-[#787575] font-semibold text-sm ">
        <ul className="flex gap-2 cursor-pointer">
          <li>
            <a>Feature Request</a>
          </li>
          <li>
            <a>Contact Us</a>
          </li>
        </ul>
      </div>
      <div>
        <ul className="flex text-[#787575] gap-6 cursor-pointer">
          <li>
            <a>
              <FontAwesomeIcon icon={faXTwitter} className="text-2xl" />
            </a>
          </li>
          <li>
            <a>
              <Send className="text-sm"></Send>
            </a>
          </li>
          <li>
            <a>
              <File className="text-sm"></File>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
