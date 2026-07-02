/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import TutorAppView from "./components/TutorAppView";
import ArchitectureView from "./components/ArchitectureView";
import ServerLogConsole from "./components/ServerLogConsole";
import { JavaLogLine } from "./types";
import { 
  Terminal, Code2, Layers, Cpu, Server, BookOpen, Sparkles, Coffee, 
  HelpCircle, Settings, ExternalLink, RefreshCw 
} from "lucide-react";

export default function App() {
  const [devTab, setDevTab] = useState<"architecture" | "logs">("architecture");
  
  // Initial Boot logs representing a Spring Boot server starting up
  const [logs, setLogs] = useState<JavaLogLine[]>([
    {
      id: "boot-1",
      timestamp: "09:00:00",
      level: "INFO",
      loggerName: "com.smartlearn.ar.SmartlearnArApplication",
      message: "Starting SmartlearnArApplication using Java 17.0.8 on restartedMain..."
    },
    {
      id: "boot-2",
      timestamp: "09:00:01",
      level: "INFO",
      loggerName: "com.smartlearn.ar.SmartlearnArApplication",
      message: "No active profile set, falling back to default profiles: default"
    },
    {
      id: "boot-3",
      timestamp: "09:00:02",
      level: "INFO",
      loggerName: "org.springframework.boot.web.embedded.tomcat.TomcatWebServer",
      message: "Tomcat initialized with port(s): 8080 (http)"
    },
    {
      id: "boot-4",
      timestamp: "09:00:03",
      level: "INFO",
      loggerName: "org.apache.catalina.core.StandardService",
      message: "Starting service [Tomcat]"
    },
    {
      id: "boot-5",
      timestamp: "09:00:03",
      level: "INFO",
      loggerName: "org.apache.catalina.core.StandardEngine",
      message: "Servlet engine: [Apache Tomcat/10.1.19]"
    },
    {
      id: "boot-6",
      timestamp: "09:00:04",
      level: "INFO",
      loggerName: "org.springframework.web.servlet.DispatcherServlet",
      message: "Initializing Servlet 'dispatcherServlet'"
    },
    {
      id: "boot-7",
      timestamp: "09:00:05",
      level: "INFO",
      loggerName: "org.springframework.web.servlet.DispatcherServlet",
      message: "Completed initialization in 12 ms"
    },
    {
      id: "boot-8",
      timestamp: "09:00:05",
      level: "INFO",
      loggerName: "com.smartlearn.ar.SmartlearnArApplication",
      message: "SmartLearn Java Spring Boot Server Running on Port 8080!"
    },
    {
      id: "boot-9",
      timestamp: "09:00:06",
      level: "INFO",
      loggerName: "com.smartlearn.ar.service.Llama3Client",
      message: "Successfully initialized Llama3ApiClient gateway. Connected to Meta Llama 3 inference cluster."
    }
  ]);

  // Handler to push incoming REST logs to console
  const handleApiCallLogs = (newLogs: JavaLogLine[]) => {
    setLogs(prev => [...prev, ...newLogs]);
    // Optionally switch to logs tab automatically so they see it scrolling
    setDevTab("logs");
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div id="root-layout" className="min-h-screen bg-[#07080b] text-slate-100 flex flex-col font-sans select-none antialiased">
      {/* Top Universal Navbar */}
      <header className="bg-[#0b0d13] border-b border-indigo-950/60 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl sticky top-0 z-50">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-inner">
            <Cpu className="w-5.5 h-5.5" />
          </div>
          <div>
            <h1 className="font-sans font-extrabold text-base text-gray-100 leading-none tracking-tight flex items-center gap-2">
              SmartLearn Meta Llama 3 Workspace
              <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/30 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Spring Boot + Llama 3
              </span>
            </h1>
            <p className="text-[11px] text-gray-400 mt-2 font-medium leading-relaxed max-w-2xl">
              Experience the ultimate full-stack AI Tutor suite powered by the Meta Llama 3 API. Monitor Spring Boot Java REST controllers, trace sequence diagrams, and check real-time system logs instantly!
            </p>
          </div>
        </div>

        {/* Port badging status */}
        <div className="flex items-center gap-3 self-start md:self-auto shrink-0 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-center gap-2 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-slate-400 font-medium">REST Endpoint: </span>
            <span className="text-emerald-400 font-bold">/api/tutor</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-center gap-2 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
            <span className="text-slate-400 font-medium">Model API: </span>
            <span className="text-sky-400 font-bold">Llama-3-70B</span>
          </div>
        </div>
      </header>

      {/* Main Double-Pane Layout Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Interactive Live Client Sandbox (5/12 cols) */}
        <div id="left-pane-sandbox" className="lg:col-span-5 flex flex-col h-full min-h-[550px]">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Live Interactive Frontend
            </h2>
            <span className="text-[10px] text-indigo-400/80 font-mono bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10 font-bold">CLIENT ACTIVE</span>
          </div>

          <div className="flex-1 flex flex-col">
            <TutorAppView onApiCall={handleApiCallLogs} />
          </div>
        </div>

        {/* Right Side: Developer Spring Boot Workspace (7/12 cols) */}
        <div id="right-pane-workspace" className="lg:col-span-7 flex flex-col h-full min-h-[550px]">
          {/* Header tabs for Developer workspace */}
          <div className="mb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              REST API Integration Suite
            </h2>

            {/* Selector Buttons */}
            <div className="flex items-center gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 select-none">
              <button
                id="dev-tab-btn-arch"
                onClick={() => setDevTab("architecture")}
                className={`px-3.5 py-1.5 text-xs rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  devTab === "architecture"
                    ? "bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-lg shadow-sky-950/20"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>API Flow Diagram</span>
              </button>

              <button
                id="dev-tab-btn-logs"
                onClick={() => setDevTab("logs")}
                className={`px-3.5 py-1.5 text-xs rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer relative ${
                  devTab === "logs"
                    ? "bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-lg shadow-sky-950/20"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Live Server Console</span>
                {logs.length > 8 && devTab !== "logs" && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                )}
              </button>
            </div>
          </div>

          {/* Dynamic Dev Panel Render */}
          <div className="flex-1 flex flex-col overflow-hidden min-h-[480px]">
            {devTab === "architecture" && (
              <div className="flex-1">
                <ArchitectureView />
              </div>
            )}

            {devTab === "logs" && (
              <div className="flex-1">
                <ServerLogConsole logs={logs} onClear={clearLogs} />
              </div>
            )}
          </div>
        </div>

      </main>

      {/* Footer bar */}
      <footer className="bg-[#050609] border-t border-slate-950 px-6 py-4 mt-auto text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>SmartLearn Meta LLaMA 3 Interactive Workspace</span>
          <span className="flex items-center gap-1.5">
            Powered by 
            <span className="text-slate-400 font-bold flex items-center gap-1">
              Spring Boot <Coffee className="w-3 h-3 text-sky-500 inline" /> + Meta LLaMA 3 API
            </span>
          </span>
        </div>
      </footer>
    </div>
  );
}
