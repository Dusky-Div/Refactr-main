import { IconBrandGithub } from "@tabler/icons-react";

const TopBar = () => {
  return (
    <div className="flex w-full h-fit px-6 py-4 bg-[#000] text-white border-b border-[#212121]">
      <div className="flex justify-between items-center w-full">
        <button className="flex rounded-full gap-2 px-4 py-2 border-2 border-[#ACD83A]">
          <div className="flex items-center">
            <IconBrandGithub />
          </div>
          <p className="font-fustat">Github</p>
        </button>
      </div>
    </div>
  );
};

export default TopBar;
