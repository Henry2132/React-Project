import { File, Send } from "lucide-react";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Icon } from "../ui/icon";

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
        <ul className="flex gap-6">
          <li>
            <a>
              <Icon icon={<FontAwesomeIcon icon={faXTwitter}/>} variant={"default"} size={"xl"} ></Icon>
              
            </a>
          </li>
          <li>
            <a>
              <Icon icon={ <Send />} variant={"default"} size={"sm"}></Icon>
             
            </a>
          </li>
          <li>
            <a>
              <Icon icon={ <File />} variant={"default"} size={"sm"}></Icon>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
