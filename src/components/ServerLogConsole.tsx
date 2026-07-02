/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { JavaLogLine } from "../types";
import { Terminal, ShieldAlert, CheckCircle2, Search, Trash2, ChevronDown } from "lucide-react";

interface ServerLogConsoleProps {
  logs: JavaLogLine[];
  onClear: () => void;
}

export default function ServerLogConsole({ logs, onClear }: ServerLogConsoleProps) {
  const [filterLevel, setFilterLevel] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom when logs are added
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const filteredLogs = logs.filter((log) => {
    const matchesLevel = filterLevel === "ALL" || log.level === filterLevel;
    const matchesSearch =
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.loggerName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case "ERROR":
        return "text-red-400 font-bold bg-red-950/40 border border-red-800/50 px-1.5 rounded";
      case "WARN":
        return "text-yellow-400 font-bold bg-yellow-950/40 border border-yellow-800/50 px-1.5 rounded";
      case "INFO":
        return "text-emerald-400 font-semibold bg-emerald-950/40 border border-emerald-800/50 px-1.5 rounded";
      default:
        return "text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 px-1.5 rounded";
    }
  };

  return (
    <div id="log-console-container" className="flex flex-col h-full bg-[#0d0e12] border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Console Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#13151a] px-4 py-3 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <h3 className="font-mono text-sm font-semibold text-gray-200">
            smartlearn-backend-java Console Logs
          </h3>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search bar */}
          <div className="relative">
            <input
              id="console-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search logs..."
              className="w-36 sm:w-44 px-3 py-1 pl-8 rounded bg-gray-900 border border-gray-800 text-xs text-gray-300 focus:outline-none focus:border-emerald-500 transition-colors placeholder-gray-500"
            />
            <Search className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-2" />
          </div>

          {/* Level Filter */}
          <div className="relative">
            <select
              id="console-level-select"
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="appearance-none px-3 py-1 pr-7 rounded bg-gray-900 border border-gray-800 text-xs text-gray-300 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="ALL">ALL LEVELS</option>
              <option value="INFO">INFO</option>
              <option value="DEBUG">DEBUG</option>
              <option value="WARN">WARN</option>
              <option value="ERROR">ERROR</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-2 pointer-events-none" />
          </div>

          {/* Clear button */}
          <button
            id="clear-logs-btn"
            onClick={onClear}
            className="p-1 px-2.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white rounded text-xs transition-colors flex items-center gap-1 cursor-pointer"
            title="Clear Console"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Clear</span>
          </button>
        </div>
      </div>

      {/* Console Display Area */}
      <div id="logs-display" className="flex-1 p-4 overflow-y-auto font-mono text-xs leading-relaxed space-y-2 text-gray-300 min-h-[180px]">
        {filteredLogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-gray-600">
            <Terminal className="w-8 h-8 opacity-20 mb-2" />
            <p>No log records match filters.</p>
            <p className="text-[10px] opacity-70">Interact with the AI Tutor on the left to fire REST API calls!</p>
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className="group flex flex-col md:flex-row items-start md:items-center gap-1.5 md:gap-3 py-1 hover:bg-gray-900/40 rounded px-1.5 transition-colors border-l-2 border-transparent hover:border-emerald-500/50"
            >
              {/* Timestamp */}
              <span className="text-gray-500 select-none min-w-[70px]">{log.timestamp}</span>

              {/* Thread tag - mocked standard Spring Boot format */}
              <span className="text-gray-600 text-[10px] hidden lg:inline">
                [restartedMain]
              </span>

              {/* Log Level */}
              <span className="min-w-[65px]">
                <span className={getLevelColor(log.level)}>{log.level}</span>
              </span>

              {/* Logger source name */}
              <span className="text-gray-400 font-medium truncate max-w-[180px]" title={log.loggerName}>
                {log.loggerName.split(".").pop()}
              </span>

              {/* Message */}
              <span className="text-gray-200 flex-1 whitespace-pre-wrap break-all">
                {log.message}
              </span>
            </div>
          ))
        )}
        <div ref={consoleEndRef} />
      </div>

      {/* Console Status Footer */}
      <div className="bg-[#101216] px-4 py-2 border-t border-gray-900 flex items-center justify-between text-[10px] text-gray-500 font-mono">
        <div className="flex items-center gap-2">
          <span>Active Application: smartlearn-ar</span>
          <span>•</span>
          <span>PID: 84322</span>
        </div>
        <div>
          Showing {filteredLogs.length} of {logs.length} logs
        </div>
      </div>
    </div>
  );
}
