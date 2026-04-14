import React, { useState, useEffect, useRef } from "react";
import { Video, VideoOff, Mic, MicOff, PhoneOff, UserPlus } from "lucide-react";
import "./App.css";

export default function VideoMeetingApp() {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [roomName] = useState("MyMeetingRoom123");
  const jitsiContainerRef = useRef(null);
  const jitsiApiRef = useRef(null);

  // Jitsi Meet load koro
  useEffect(() => {
    // Jitsi script load
    const script = document.createElement("script");
    script.src = "https://meet.jit.si/external_api.js";
    script.async = true;
    script.onload = () => initJitsi();
    document.body.appendChild(script);

    return () => {
      if (jitsiApiRef.current) {
        jitsiApiRef.current.dispose();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initJitsi = () => {
    if (!window.JitsiMeetExternalAPI) return;

    jitsiApiRef.current = new window.JitsiMeetExternalAPI("meet.jit.si", {
      roomName: roomName,
      parentNode: jitsiContainerRef.current,
      width: "100%",
      height: "100%",
      configOverwrite: {
        startWithAudioMuted: false,
        startWithVideoMuted: false,
        prejoinPageEnabled: false,
      },
      interfaceConfigOverwrite: {
        TOOLBAR_BUTTONS: [
          "microphone", "camera", "chat", "tileview", "fullscreen", "hangup"
        ],
      },
    });
  };

  // Video toggle
  const toggleVideo = () => {
    if (jitsiApiRef.current) {
      jitsiApiRef.current.executeCommand("toggleVideo");
      setIsVideoOn(!isVideoOn);
    }
  };

  // Audio toggle
  const toggleAudio = () => {
    if (jitsiApiRef.current) {
      jitsiApiRef.current.executeCommand("toggleAudio");
      setIsAudioOn(!isAudioOn);
    }
  };

  // Leave call
  const hangUp = () => {
    if (jitsiApiRef.current) {
      jitsiApiRef.current.executeCommand("hangup");
    }
  };

  // Invite link copy
  const copyInviteLink = () => {
    const link = `https://meet.jit.si/${roomName}`;
    navigator.clipboard.writeText(link);
    alert("Invite link copied: " + link);
  };

  return (
    <div className="app-container">
      {/* Left Side: Jitsi Meet */}
      <div className="left-panel">
        <div ref={jitsiContainerRef} className="jitsi-container" />
        
        {/* Custom Control Bar */}
        <div className="control-bar">
          <button onClick={toggleAudio} className={`control-btn ${!isAudioOn ? 'off' : ''}`}>
            {isAudioOn ? <Mic size={20} /> : <MicOff size={20} />}
          </button>
          
          <button onClick={toggleVideo} className={`control-btn ${!isVideoOn ? 'off' : ''}`}>
            {isVideoOn ? <Video size={20} /> : <VideoOff size={20} />}
          </button>
          
          <button onClick={copyInviteLink} className="control-btn invite">
            <UserPlus size={20} />
            <span>Invite</span>
          </button>
          
          <button onClick={hangUp} className="control-btn hangup">
            <PhoneOff size={20} />
          </button>
        </div>
      </div>

      {/* Right Side: YouTube Video */}
      <div className="right-panel">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1"
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}