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
  }, []);

  const initJitsi = () => {
    if (!jitsiContainerRef.current) return;
    jitsiApiRef.current = new window.JitsiMeetExternalAPI("meet.jit.si", {
      roomName: roomName,
      parentNode: jitsiContainerRef.current,
      width: "100%",
      height: "100%",
      configOverwrite: {
        prejoinPageEnabled: false,
        startWithAudioMuted: false,
        startWithVideoMuted: false,
      },
      interfaceConfigOverwrite: {
        TOOLBAR_BUTTONS: [],
        SHOW_JITSI_WATERMARK: false,
      },
    });
  };

  const toggleVideo = () => {
    jitsiApiRef.current?.executeCommand("toggleVideo");
    setIsVideoOn(!isVideoOn);
  };

  const toggleAudio = () => {
    jitsiApiRef.current?.executeCommand("toggleAudio");
    setIsAudioOn(!isAudioOn);
  };

  const hangUp = () => {
    jitsiApiRef.current?.executeCommand("hangup");
  };

  const invitePeople = () => {
    const link = `https://meet.jit.si/${roomName}`;
    navigator.clipboard.writeText(link);
    alert("Meeting link copied: " + link);
  };

  return (
    <div className="app-container">
      <div className="meeting-section">
        <div ref={jitsiContainerRef} className="jitsi-container" />

        <div className="controls">
          <button onClick={toggleAudio} className="control-btn">
            {isAudioOn? <Mic size={24} /> : <MicOff size={24} />}
          </button>
          <button onClick={toggleVideo} className="control-btn">
            {isVideoOn? <Video size={24} /> : <VideoOff size={24} />}
          </button>
          <button onClick={invitePeople} className="control-btn invite-btn">
            <UserPlus size={24} /> Invite
          </button>
          <button onClick={hangUp} className="control-btn hangup-btn">
            <PhoneOff size={24} />
          </button>
        </div>
      </div>

      <div className="youtube-section">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/RhQvlq-mZtA?autoplay=1&mute=1"
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}