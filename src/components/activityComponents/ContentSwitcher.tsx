import { useState } from "react";

type ContentType = "text" | "image" | "video";

function ContentSwitcher() {
  const [contentType, setContentType] = useState<ContentType>("text");

  let contentElement: React.ReactNode;

  switch (contentType) {
    case "text":
      contentElement = <p>This is some text content.</p>;
      break;
    case "image":
      contentElement = (
        <img
          src="https://images.unsplash.com/photo-1761405378543-e74453424152?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1364"
          style={{ width: "300px" }}
          alt="Placeholder"
        />
      );
      break;
    case "video":
      contentElement = <video src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" autoPlay controls loop style={{ width: "500px" }}></video>;
      break;
  }

  return (
    <div>
      <h2>Content Switcher</h2>
      <div>
        <button onClick={() => setContentType("text")}>Text</button>
        <button onClick={() => setContentType("image")}>Image</button>
        <button onClick={() => setContentType("video")}>Video</button>
      </div>

      <div style={{margin: '10px'}}>{contentElement}</div>
    </div>
  );
}

export default ContentSwitcher;
