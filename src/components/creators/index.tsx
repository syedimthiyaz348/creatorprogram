import { Link,  useNavigate } from "react-router-dom";
import Shell from "../shell";

const userDetails = [
  {
    name: "John Doe",
    status: "Review pending",
    progress: "3/5",
    portfolio: "View portfolio",
    score: "85%",
    joiningDate: "12 Jan, 2024",
  },
  {
    name: "Jane Smith",
    status: "Rejected",
    progress: "2/5",
    portfolio: "View portfolio",
    score: "70%",
    joiningDate: "15 Feb, 2024",
  },
  {
    name: "Alice Johnson",
    status: "Submitted",
    progress: "4/5",
    portfolio: "View portfolio",
    score: "90%",
    joiningDate: "20 Mar, 2024",
  },
  {
    name: "Bob Brown",
    status: "Certified creator",
    progress: "4/5",
    portfolio: "View portfolio",
    score: "95%",
    joiningDate: "25 Apr, 2024",
  }
]

const Creators = () => {
  const navigate = useNavigate();

  const handleRowClick = (user: { name: string; status: string; progress: string; portfolio: string; score: string; joiningDate: string; }) => {
    navigate('/userProfile', { state: { user } });
  };
  return (
    <div className="flex flex-row">
      <Shell />
      <div className="w-full">
        <div className="h-[5.556vw] border-b border-[#1118271A]"></div>
      <div className="bg-white text-black text-8xl p-[2.083vw] w-full">
        <h1 className="text-base font-semibold">Creator Management</h1>
        <p className="text-sm font-normal">
          Manage creators and track their progress through the certification
          program
        </p>
        <div>
          <input
            type="text"
            className="border border-[#1A2B3B1A] text-sm"
            placeholder="Search creator’s"
          />
          <table className="table-auto w-full mt-8 text-base h-[2.361vw]">
            <thead >
              <tr className="bg-[#F9FAFB] h-8 w-100% p-[0.69vw]">
                <th className="w-[10.972vw]">creator</th>
                <th className="w-[10.347vw]">status</th>
                <th className="w-[15.625vw]">progress</th>
                <th className="w-[6.875vw]">Portfolio</th>
                <th className="w-[5.556vw]">score</th>
                <th className="w-[10vw]">joining date</th>
                <th className="w-[11.458vw]">actions</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {userDetails.map((user, index) => (
              <tr key={index} className="h-[4.167vw] border border-[#0000000D]" onClick={() => handleRowClick(user)}>
                <td className="border border-[#0000000D] border-t-none"><Link to={'/userProfile'}>{user.name}</Link></td>
                <td className="border border-[#0000000D] border-t-none">
                  <div className="border m-2.5 flex items-center border-gray bg-gray-50 rounded-full justify-center items-center">
                    {user.status}
                  </div>
                </td>
                <td className="border border-[#0000000D] border-t-none">
                  <div className="p-[1.39vw]" >
                    <label>{user.progress}</label>
                    <progress className="w-full h-1 border border-red-50 rounded-2xl rounded-2xl " value={parseInt(user.progress)} max="5"></progress>
                  </div>
                </td>
                <td className="border border-[#0000000D] border-t-none">{user.portfolio}</td>
                <td className="border border-[#0000000D] border-t-none">{user.score}</td>
                <td className="border border-[#0000000D] border-t-none">{user.joiningDate}</td>
                <td className="border border-[#0000000D] border-t-none">
                  <button>view details</button>
                </td>
              </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Creators;
