import React from "react";
import { createTask } from "../services/taskService";
import * as chrono from "chrono-node";

function VoiceInput({ fetchTasks }) {
  function parseVoiceCommand(text) {
    const listMatch = text.match(/personal|work|grocery/i);
    const listName = listMatch
      ? listMatch[0].charAt(0).toUpperCase() + listMatch[0].slice(1)
      : "Personal";

    const notesMatch = text.match(/notes (.+?)(?: before|$)/i);
    const notes = notesMatch ? notesMatch[1] : "";

    const dueDateMatch = text.match(/before (.+)/i);
    let dueDate = null;
    if (dueDateMatch) {
      const parsedDate = chrono.parseDate(dueDateMatch[1]);
      if (parsedDate) dueDate = parsedDate;
    }

    let title = text
      .replace(/add|to personal list|to work list|to grocery list|notes .+|before .+/gi, "")
      .trim();

    return { title, listName, notes, dueDate };
  }

  const handleVoiceCommand = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support voice recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onresult = async (event) => {
      const voiceText = event.results[0][0].transcript;
      const parsedTask = parseVoiceCommand(voiceText);

      if (!parsedTask.title) {
        alert("Could not detect task title from your voice.");
        return;
      }

      try {
        await createTask(parsedTask);
        fetchTasks();
        alert(`Task "${parsedTask.title}" added to ${parsedTask.listName} list.`);
      } catch (err) {
        console.error("Error adding task via voice:", err);
        alert("Failed to add task via voice.");
      }
    };

    recognition.onerror = (err) => {
      console.error("Voice recognition error:", err);
      alert("Voice recognition failed.");
    };

    recognition.start();
  };

  return (
    <div className="voice-input-container"> {/* New container for consistency */}
      <button className="voice-input-button" onClick={handleVoiceCommand}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-mic"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
        Add Task by Voice
      </button>
    </div>
  );
}

export default VoiceInput;