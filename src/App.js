import React, { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const jitsiApiRef = useRef(null);
  const [isMeetingStarted, setIsMeetingStarted] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState(null); // 👈 Notun state

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://jitsi.riot.im/external_api.js';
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
    const urlParams = new URLSearchParams(window.location.search);
    const roomName = urlParams.get('room') || 'MyMeetingRoom123';

    const domain = 'jitsi.riot.im';
    const options = {
      roomName: roomName,
      width: '100%',
      height: '100%',
      parentNode: document.querySelector('#jitsi-container'),
      userInfo: { displayName: 'Renu' },
      configOverwrite: {
        prejoinPageEnabled: false,
        startWithAudioMuted: false,
        startWithVideoMuted: false,
        disableDeepLinking: true,
      },
      interfaceConfigOverwrite: {
        TOOLBAR_BUTTONS: [],
        SHOW_JITSI_WATERMARK: false,
      }
    };

    const api = new window.JitsiMeetExternalAPI(domain, options);
    jitsiApiRef.current = api;

    api.addEventListener('videoConferenceJoined', () => {
      setIsMeetingStarted(true);
    });

    api.addEventListener('videoConferenceLeft', () => {
      setIsMeetingStarted(false);
      setActiveSpeaker(null);
    });

    // 👇 Eta holo main jinis - Active Speaker Detect
    api.addEventListener('dominantSpeakerChanged', (event) => {
      console.log("Active speaker ID:", event.id);
      if (event.id) {
        const participants = api.getParticipantsInfo();
        const speaker = participants.find(p => p.participantId === event.id);
        setActiveSpeaker(speaker || null);
      } else {
        setActiveSpeaker(null); // Keu kotha bolche na
      }
    });
  };

  //... Tomar Mic, Cam, Chat, Invite, YT, End function same...

  const toggleMic = () => jitsiApiRef.current?.executeCommand('toggleAudio');
  const toggleCam = () => jitsiApiRef.current?.executeCommand('toggleVideo');
  const toggleChat = () => jitsiApiRef.current?.executeCommand('toggleChat');
  const hangup = () => {
    jitsiApiRef.current?.executeCommand('hangup');
    setIsMeetingStarted(false);
  };

  const invite = () => {
    const roomName = 'MyMeetingRoom123';
    const meetingLink = `${window.location.origin}?room=${roomName}`;
    navigator.clipboard.writeText(meetingLink);
    alert(`Link copied ✅\n\n${meetingLink}`);
  };

  const shareYouTube = () => {
    const url = prompt("YouTube link dao:");
    if (url && jitsiApiRef.current) {
      let videoId = '';
      if (url.includes("youtu.be/")) videoId = url.split("youtu.be/")[1].split("?")[0];
      else if (url.includes("watch?v=")) videoId = url.split("watch?v=")[1].split("&")[0];
      if (videoId) {
        const finalUrl = `https://www.youtube.com/watch?v=${videoId}`;
        jitsiApiRef.current.executeCommand('startShareVideo', finalUrl);
      }
    }
  };

  return (
    <div className="App">
      <div className="meeting-container">
        <div id="jitsi-container" />

        {/* 👇 FLOATING WINDOW - Active Speaker er upor */}
        {activeSpeaker && isMeetingStarted && (
          <div className="speaker-overlay">
            <div className="floating-video">
              <p>🎤 {activeSpeaker.displayName} bolche</p>
              {/* Ekhane tomar video bosbe. Ekhon test er jonno sample video */}
              <video
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        )}

        {/* Tomar Custom Controls */}
        {isMeetingStarted && (
          <div className="controls">
            <button onClick={toggleMic} className="control-btn">Mic</button>
            <button onClick={toggleCam} className="control-btn">Cam</button>
            <button onClick={toggleChat} className="control-btn">Chat</button>
            <button onClick={invite} className="control-btn">Invite</button>
            <button onClick={shareYouTube} className="control-btn">YT</button>
            <button onClick={hangup} className="control-btn hangup">End</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;