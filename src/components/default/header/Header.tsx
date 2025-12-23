import Image from "next/image";
import "./style.scss";
import { TextAlignJustify } from "lucide-react";

const Header = () => {
  return (
    <header id="Header">
      <div className="logo_container">
        <Image
          src="/assets/logos/tcg_logo.png"
          alt="The Crochet Ghar Logo"
          fill
        />
      </div>
      <button type="button">
        <TextAlignJustify />
      </button>
    </header>
  );
};

export default Header;
