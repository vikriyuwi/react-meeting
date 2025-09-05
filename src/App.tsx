import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { ZoomMtg } from '@zoom/meetingsdk'

ZoomMtg.preLoadWasm();
ZoomMtg.prepareWebSDK();

function App() {
  const leaveUrl = "http://127.0.0.1:5173";

  const [darkMode, setDarkMode] = useState(false);

  const [params, setParams] = useState({
    email: "",
    meeting_number: "",
    role: ""
  })

  const [isLoading, setIsLoading] = useState(false)
  const [meeting, setMeeting] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<any>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setDarkMode(media.matches);

    const listener = (e: MediaQueryListEvent) => setDarkMode(e.matches);
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    setIsLoading(true)
    const query = new URLSearchParams(window.location.search)
    const urlParams = {
      email: query.get("email") || "",
      meeting_number: query.get("meeting_number") || "",
      role: query.get("role") || ""
    }
    setParams(urlParams)

    if(urlParams.email && urlParams.meeting_number && urlParams.role) {
      axios.post("http://127.0.0.1:3000/api/zoom", urlParams, {
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          setMeeting(res.data.data);
          setIsLoading(false)
        })
        .catch((err) => {
          if (err.response && err.response.data && err.response.data.message) {
            setErrorMessage(err.response.data.message); // Set error from server message
          } else {
            setErrorMessage("Something went wrong. Please try again."); // Fallback
          }
          setIsLoading(false)
        });
    } else {
      setIsLoading(false)
      setErrorMessage("Something went wrong")
    }
  }, []);

  const getSignature = async () => {
    startMeeting(meeting.signature)
  }

  function formatDateString(timestamp: string) {
    const date = new Date(timestamp);

    return new Intl.DateTimeFormat('en-GB', {
      weekday: 'long',    // Friday
      year: 'numeric',    // 2025
      month: 'long',      // September
      day: 'numeric',     // 12
      hour: '2-digit',    // 17
      minute: '2-digit',  // 00
      second: '2-digit',  // 00
      hour12: false,      // 24-hour format
      timeZone: 'UTC'     // keeps the Z (UTC) intact
    }).format(date);
  }

  function startMeeting(signature: string) {
    // console.log("Joining with:", {
    //   signature: meeting?.signature,
    //   meetingNumber: params.meeting_number,
    //   passWord: meeting?.meeting_password,
    //   userName: meeting?.name,
    //   userEmail: params.email,
    //   zak: meeting?.zak,
    // });

    if (!meeting?.signature || !params.meeting_number) {
      console.error("Missing Zoom credentials");
      console.log(meeting)
      return;
    }

    document.getElementById("zmmtg-root")!.style.display = "block";

    ZoomMtg.init({
      leaveUrl: leaveUrl,
      patchJsMedia: true,
      leaveOnPageUnload: true,
      success: (success: unknown) => {
        console.log(success);
        // can this be async?
        ZoomMtg.join({
          signature: signature,
          meetingNumber: params.meeting_number,
          passWord: meeting.meeting_password,
          userName: meeting.name,
          userEmail: params.email,
          zak: meeting.zak,
          success: (success: unknown) => {
            console.log(success);
          },
          error: (error: unknown) => {
            console.log(error);
          },
        });
      },
      error: (error: unknown) => {
        console.log(error);
      },
    });
  }

  return (
    <div
      className='App'
    >
      <SkeletonTheme
        baseColor={darkMode ? "#202020" : "#e0e0e0"}
        highlightColor={darkMode ? "#444" : "#f5f5f5"}
      >
        {/* <h1>Hi, {meeting ? meeting.name : <Skeleton width={100} />}</h1> */}
        { isLoading && (
          <div className="card p-6 my-8 rounded-2xl">
            <div className="flex flex-row w-full items-center">
              <h3 className="font-bold text-center mx-auto"><Skeleton width={200} /></h3>
            </div>
            <hr />
            <Skeleton width={250} count={3} />
            <hr />
            <Skeleton className='w-full' height={36}/>
          </div>
        )}
        
        { meeting && (
          <>
          <h5>Hi, {meeting.name}</h5>
          <div className="card p-6 my-8 rounded-2xl">
            <div className="flex flex-row w-full items-center">
              <h3 className="font-bold text-center mx-auto">{meeting.meeting_title}</h3>
            </div>
            <hr />
            <div>
              <span>Meeting will start at</span><br />
              <span>{formatDateString(meeting.meeting_start)}</span><br />
              <span>for {meeting.meeting_duration} minutes</span>
            </div>
            <hr />
            <button type='button' onClick={getSignature} className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Start Meeting</button>
          </div>
          <p>Contact the customer support if you got any problem</p>
          </>
        )}
        
        { errorMessage && (
            <div className="card p-6 my-8 rounded-2xl">
                <span>{errorMessage}</span>
            </div>
        )}
        
      </SkeletonTheme>
    </div>

  )
}

export default App
