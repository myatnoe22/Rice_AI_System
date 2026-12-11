import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Backend ကို ချိတ်ဆက်နေပါသည်...");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend connection failed");
        }
        return response.json();
      })
      .then((data) => {
        setMessage(data.message);
        setStatus("success");
      })
      .catch(() => {
        setMessage("Backend ချိတ်ဆက်မှု မအောင်မြင်ပါ။");
        setStatus("error");
      });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-green-700">
          Myanmar Rice AI System
        </h1>

        <p className="mt-4 text-gray-600">
          မြန်မာဆန်စက်များအတွက် AI အခြေပြုစနစ်
        </p>

        <div className="mt-6 p-4 rounded-lg bg-slate-50">
          <p className="font-semibold">Backend Connection</p>

          <p
            className={
              status === "success"
                ? "text-green-600"
                : status === "error"
                  ? "text-red-600"
                  : "text-orange-500"
            }
          >
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;

