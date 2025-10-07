import { Link } from "react-router-dom";

const Shell = () => {
  return (
    <div className="bg-gray-50 text-black p-8 pl-3 h-dvh w-[17.708vw] space-beween flex flex-col">
      <div>
        <img
          className="h-[3.102vw] w-[9.583vw] ml-[1.458vw]"
          src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/creatorLogoM.svg"
        />
        <div className="w-full gap-[0.208vw]">
            <Link
          to="/"
          className="block mt-10 text-sm font-medium text-[#17304A]-500 hover:text-[#17304A]-600"
        >
          <div className="hover:bg-[#3674B51A] pt-3.5 pb-3.5 pl-5 pr-5 rounded-[0.69vw] flex items-center">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/shell/dashboard.svg"
              className="inline h-[1.111vw] w-[1.111vw] mr-2"
            />
            <span>Dashboard</span>
          </div>
        </Link>
        <Link
          to="/creators"
          className="block text-sm font-medium text-[#17304A]-500 hover:text-[#17304A]-600"
        >
          <div className="hover:bg-[#427EE41A] pt-3.5 pb-3.5 pl-5 pr-5 rounded-[0.69vw] flex items-center">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/shell/creator.svg"
              className="inline h-[1.111vw] w-[1.111vw] mr-2"
            />
            <span>Creators</span>
          </div>
        </Link>
        <Link
          to="/Myprojects"
          className="block text-sm font-medium text-[#17304A]-500 hover:text-[#17304A]-600"
        >
          <div className="hover:bg-[#5B913B1A] pt-3.5 pb-3.5 pl-5 pr-5 rounded-[0.69vw] flex items-center">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/shell/myprojects.svg"
              className="inline h-[1.111vw] w-[1.111vw] mr-2"
            />
            <span>My projects</span>
          </div>
        </Link>
        <Link
          to="#"
          className="block text-sm font-medium text-[#17304A]-500 hover:text-[#17304A]-600"
        >
          <div className="hover:bg-[#43B2FF1A] pt-3.5 pb-3.5 pl-5 pr-5 rounded-[0.69vw] flex items-center">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/shell/examplesites.svg"
              className="inline h-[1.111vw] w-[1.111vw] mr-2"
            />
            <span>Example sites</span>
          </div>
        </Link>
        </div>
      </div>
      <div className="mt-auto">
        <Link
          to="#"
          className="block mt-10 text-sm font-medium text-[#17304A]-500 hover:text-[#17304A]-600"
        >
          <div className="hover:bg-[#FF89471A] pt-3.5 pb-3.5 pl-5 pr-5 rounded-[0.69vw] flex items-center">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/shell/walkthrough.svg"
              className="inline h-[1.111vw] w-[1.111vw] mr-2"
            />
            <span>Walk through</span>
          </div>
        </Link>
        <Link
          to="#"
          className="block text-sm font-medium text-[#17304A]-500 hover:text-[#17304A]-600"
        >
          <div className="hover:bg-[#3674B51A] pt-3.5 pb-3.5 pl-5 pr-5 rounded-[0.69vw] flex items-center">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/sitezump/shell/logout2.svg"
              className="inline h-[1.111vw] w-[1.111vw] mr-2"
            />
            <span>Logout</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Shell;
