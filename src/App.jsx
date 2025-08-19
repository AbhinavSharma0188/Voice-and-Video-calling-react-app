import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { useEffect, useRef } from "react";
import { ZIM } from "zego-zim-web";

function App() {
  const zpRef = useRef(null);

  const userID = "user" + Math.floor(Math.random() * 1000);
  const userName = "userName_" + userID;
  const appID = 1037355103;
  const serverSecret = "c6296a88ab9d1cc53e0234a4207dd78a";

  // Generate test token
  const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    null,
    userID,
    userName
  );

  useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(TOKEN);
    zpRef.current = zp;
    zp.addPlugins({ ZIM });
  }, []); // ✅ empty dependency array

  // ✅ Invite function
  function invite(callType) {
    const targetUser = {
      userID: prompt("Enter callee's userId"),
      userName: prompt("Enter callee's userName"),
    };

    zpRef.current
      .sendCallInvitation({
        callees: [targetUser],
        callType, // pass call type dynamically
        timeout: 60,
      })
      .then((res) => {
        console.warn("Invitation sent:", res);
      })
      .catch((err) => {
        console.error("Invitation error:", err);
      });
  }

  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#91a7bb] to-black flex items-center justify-center">
      <div className="w-[500px] h-[400px] bg-[#292e33] border-2 border-gray-500 flex flex-col items-center justify-center gap-6 p-6 rounded-xl">
        <h2 className="text-white text-[20px]">
          <span className="text-blue-500">Username: </span>
          {userName}
        </h2>
        <h2 className="text-white text-[20px]">
          <span className="text-blue-500">Userid: </span>
          {userID}
        </h2>

        {/* ✅ Correct button actions */}
        <button
          className="w-[200px] h-[50px] bg-white text-black text-lg rounded-2xl"
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}
        >
          Voice Call
        </button>

        <button
          className="w-[200px] h-[50px] bg-white text-black text-lg rounded-2xl"
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}
        >
          Video Call
        </button>
      </div>
    </div>
  );
}

export default App;
