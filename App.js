import React, { useState } from "react";
import jsPDF from "jspdf";

export default function TempleRoundsTracker() {
  const TOTAL_ROUNDS = 108;
  const [completed, setCompleted] = useState([]);
  const [timestamps, setTimestamps] = useState([]);

  const toggleRound = (index) => {
    if (!completed.includes(index)) {
      const now = new Date();
      setCompleted([...completed, index]);
      setTimestamps([...timestamps, now]);
    }
  };

  const formatTime = (date) => {
    if (!date) return "--:--";
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formatDuration = (seconds) => {
    if (!seconds) return "--";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}m ${secs}s`;
  };

  let estimated108EndTime = null;
  let avgPerRound = null;
  let lastRoundDuration = null;

  if (timestamps.length > 0) {
    if (timestamps.length > 1) {
      const totalElapsed = (timestamps[timestamps.length - 1] - timestamps[0]) / 1000; // seconds
      avgPerRound = totalElapsed / (timestamps.length - 1);
      lastRoundDuration = (timestamps[timestamps.length - 1] - timestamps[timestamps.length - 2]) / 1000;
    } else {
      avgPerRound = 60;
    }
    estimated108EndTime = new Date(timestamps[0].getTime() + avgPerRound * (TOTAL_ROUNDS - 1) * 1000);
  }

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Śrī Venkateswara Swamy 108 Rounds Tracker", 20, 20);
    doc.setFontSize(12);
    doc.text("Om Namo Venkatesaya 🙏", 20, 40);
    doc.text("You have successfully completed 108 rounds.", 20, 55);
    doc.text("May Lord Venkateswara bless you with peace and prosperity.", 20, 70);
    doc.text("[Venkateswara Swamy Image Here]", 20, 100);
    doc.text("108 Rounds Completed Successfully 🎉", 20, 130);
    doc.save("Temple108RoundsCompletion.pdf");
  };

  return (
    <div className=\"p-6 min-h-screen bg-orange-50 flex flex-col items-center\">
      <h1 className=\"text-2xl font-bold mb-4 text-orange-700\">Temple 108 Rounds Tracker</h1>
      <div className=\"grid grid-cols-12 gap-2\">
        {Array.from({ length: TOTAL_ROUNDS }, (_, i) => {
          const rowColor = Math.floor(i / 12) % 2 === 0 ? \"bg-blue-100\" : \"bg-yellow-100\";
          return (
            <button
              key={i}
              onClick={() => toggleRound(i)}
              className={\`w-8 h-8 flex items-center justify-center rounded-md border text-sm font-medium 
                \${completed.includes(i) ? \"bg-green-500 text-white\" : rowColor + \" text-gray-700 border-gray-300\"}\`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <div className=\"mt-6 text-center\">
        <p className=\"text-lg\">Completed: {completed.length} / {TOTAL_ROUNDS}</p>
        <p>First Round Completed At: {formatTime(timestamps[0])}</p>
        <p>Estimated End (108th Round): {formatTime(estimated108EndTime)}</p>
        <p>Last Round Duration: {formatDuration(lastRoundDuration)}</p>
        <p>Average Per Round: {formatDuration(avgPerRound)}</p>
        {completed.length === TOTAL_ROUNDS && (
          <button
            onClick={downloadPDF}
            className=\"mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg shadow\">Download Completion PDF</button>
        )}
      </div>
    </div>
  );
}