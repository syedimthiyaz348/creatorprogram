import { useLocation, useNavigate } from "react-router-dom";
import Shell from "../shell";

const Userprofile = () => {
  const location = useLocation();
  const user = location.state?.user;
  return (
    <div className="flex flex-row">
      <Shell />
      <div className="w-full flex flex-col flex-1 p-[2.083vw] ">
        <div>
          <div className="h-[14.236vw] bg-red-50 flex flex-row flex-1 items-center border rounded-[0.69vw] border-gray-300">
            <div className="w-[12.5vw] border h-full bg-[#F9FAFB] border-[#0000000D] rounded-l-[0.69vw] flex flex-col items-center justify-center">
              <img
                src={user?.profilePicture || "https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/userProfile/account-grey-icon.svg"}
                alt="Profile"
                className="w-[6.944vw] h-[6.944vw] rounded-full object-cover"/>
              <h1 className="text-base font-bold mt-[0.69vw] ">{user.name}</h1>
            <p></p>
            </div>
            <div className="bg-white flex flex-col flex-1 h-full rounded-r-[0.69vw] p-[2.083vw]">
              <p>{user.name}, a Bangalore-based software engineer with a flair for contemporary living and strategic investments, recently secured a residence at Shriram Hebbal One—an upscale address nestled in one of the city’s most coveted locales,  recently secured a residence at Shriram Hebbal One—an upscale address.</p>
              <p className="mt-[1.042vw] text-[0.833vw] font-[#00000066]">Date of joining : <span className="font-semibold">February 24, 2024</span></p>
            </div>
          </div>
        </div>
        <div>
          <div className="flex flex-row mt-[2.083vw] gap-4 text-sm font-medium text-[#17304A]-500">
            <div className="h-[2.083vw] w-[5.486vw] hover:bg-[#17304A12] flex items-center justify-center "><p>Overview</p></div>
          <div className="h-[2.083vw] w-[5.486vw] hover:bg-[#17304A12] flex items-center justify-center hover:font-[#17304A]"><p>Projects</p></div>
          </div>
          <div>
            <div className="h-[3.056vw] bg-[#F9FAFB] px-[1.39vw] py-[1.042vw] flex flex-row items-center border-t-[0.069vw] border-[#0000000D] mt-[2.083vw]">
              <img src="https://dev.modlix.com/api/files/static/file/SYSTEM/creatorprogram/admin/Vector1.svg" className="inline h-[0.97vw] w-[0.97vw] mr-[0.694vw]" />
              <p className="font-bold text-sm">Contact Information</p>
            </div>
            <div className="w-1/2 p-[1.39vw] text-sm">
              <div className="flex flex-row mt-[1.736vw]"><p className="flex flex-1 whitespace-nowrap text-[#00000099] font-medium ">Full name</p> <p className="flex flex-1 font-medium"> {user.name}</p></div>
              <div className="flex flex-row mt-[2.431vw]"><p className="flex flex-1 whitespace-nowrap text-[#00000099] font-medium">Email ID</p> <p className="flex flex-1 font-medium"> himaharsha.d@modlix.com</p></div>
              <div className="flex flex-row mt-[2.431vw]"><p className="flex flex-1 whitespace-nowrap text-[#00000099] font-medium">Profession</p> <p className="flex flex-1 font-medium"> Student</p></div>
            </div>
          </div>
        </div>
    </div>
    </div>
  );
};
export default Userprofile;
