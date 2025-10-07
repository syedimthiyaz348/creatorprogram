import Shell from "../shell";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex flex-row">
      <Shell />
      <div className="w-full">
        <div className="h-[5.556vw] border-b border-[#1118271A]"></div>
        <div className="bg-white text-black font-inter p-[2.083vw]">
        <h1 className="text-base font-semibold">Dashboard overview</h1>
        <p className="text-sm font-normal">
          Monitor creator program performance and review workload
        </p>

        <div className="flex flex-row gap-9 pt-8">
          <Link to="/creators">
            <div className="flex flex-column items-center w-xs border rounded-2xl h-20 pl-8 border-[#1118271A] shadow-[0px_5px_2px_0px_#00000014]">
              <img
                src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/admin/Group+1707487525.svg"
                className="inline h-[2.014vw] w-[2.014vw] m-2"
              />
              <div>
                <h3 className="text-xl font-bold">120</h3>
                <p className="text-sm text-[#427EE4] font-semibold">
                  {" "}
                  Total creators
                </p>
              </div>
            </div>
          </Link>
          <div className="flex flex-column items-center w-xs border rounded-2xl h-20 pl-8 border-[#1118271A] shadow-[0px_5px_2px_0px_#00000014]">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/admin/Group+1707487529.svg"
              className="inline h-[2.014vw] w-[2.014vw] m-2"
            />
            <div>
              <h3 className="text-xl font-bold">12</h3>
              <p className="text-sm font-semibold text-[#34A853]">
                {" "}
                Active Reviews
              </p>
            </div>
          </div>
          <div className="flex flex-column items-center w-xs border rounded-2xl h-20 pl-8 border-[#1118271A] shadow-[0px_5px_2px_0px_#00000014]">
            <img
              src="https://modlix.com/api/files/static/file/SYSTEM/creatorprogram/admin/Group+1707487531.svg"
              className="inline h-[2.014vw] w-[2.014vw] m-2"
            />
            <div>
              <h3 className="text-xl font-bold">10</h3>
              <p className="text-sm font-semibold text-[#3AA6B9]">
                {" "}
                Certified Creators
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Dashboard;
