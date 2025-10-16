import { useState } from "react";
import { Link } from "react-router-dom";

const Shell = () => {
  const [walkThroughPopup, setWalkThroughPopup] = useState(false);
  const onClickWalkThrough = () => {
    setWalkThroughPopup(true);
  };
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
          <div
            className="hover:bg-[#FF89471A] pt-3.5 pb-3.5 pl-5 pr-5 rounded-[0.69vw] flex items-center"
            onClick={onClickWalkThrough}
          >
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
      {walkThroughPopup && (
        <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-[64.097vw] flex flex-col">
            <button
              className="bg-transparent text-black px-0 py-0 rounded self-end"
              onClick={() => setWalkThroughPopup(false)}
            >
              X
            </button>
            <div>
              <h2 className="text-2xl font-bold mb-4">
                Welcome to the SiteZump Creator Program!
              </h2>
              <div>
                <p className="mb-4">
                  We are thrilled to have you join our community of innovators
                  and builders, where you can showcase your talent, grow
                  professionally, and even earn serious money by becoming a
                  SiteZump Creator.
                </p>
                <p className="mb-4">
                  The SiteZump Creator Program is designed to empower you to
                  unleash your creativity using SiteZump’s no-code/low-code,
                  AI-powered platform—a powerful tool for building high-
                  converting landing pages and websites with 50+ pre-designed
                  elements. Think of it as building websites just like playing
                  with Lego blocks—simple, intuitive, and fun.
                </p>
                <p className="mb-4">
                  By building impressive projects, you’ll gain recognition for
                  your skills, earn opportunities, and establish yourself as a
                  professional creator. This guide will walk you through
                  everything you need to know to get started and succeed.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">
                Mission & Vision
              </h2>
              <div>
                <h3>Our Mission</h3>
                <p>To empower creators, developers, and innovators worldwide with cutting-edge, no- code/low-code tools that make professional website and landing page creation accessible, efficient, and rewarding.</p>
              </div>
              <div>
                <h3>Our Mission</h3>
                <p>To empower creators, developers, and innovators worldwide with cutting-edge, no- code/low-code tools that make professional website and landing page creation accessible, efficient, and rewarding.</p>
              </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shell;
