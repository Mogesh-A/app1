/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ArrowRight, Globe, Layers, Cpu, Server, Database, Code2, AlertCircle } from "lucide-react";

interface StepDetail {
  title: string;
  subtitle: string;
  description: string;
  role: string;
  codeFocus: string;
  files: string[];
}

export default function ArchitectureView() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: StepDetail[] = [
    {
      title: "1. Student Frontend Trigger",
      subtitle: "React Client & File Serialization",
      description: "The student enters a textual question or uploads a homework problem/diagram. The client uses JavaScript's FileReader API to serialize the selected image into standard Base64 chunks and compiles a unified JSON request carrying both the prompt and base64 image data matching the Java DTO, then dispatches a POST request to our Spring Boot backend (/api/tutor).",
      role: "User inputs, FileReader serialization, and multimodal REST request dispatch.",
      codeFocus: "FileReader.readAsDataURL() and fetch POST aggregation.",
      files: ["TutorAppView.tsx", "types.ts"]
    },
    {
      title: "2. Controller Mapping & DTO Binding",
      subtitle: "TutorController.java REST DTO Binding",
      description: "Spring Boot captures the incoming POST request at @PostMapping(\"/api/tutor\") and deserializes the JSON request into a Java TutorRequest.java DTO. It reads the raw message string alongside the optional base64Image and imageMimeType fields, validating the payload and printing high-fidelity console logs to assist developers.",
      role: "REST endpoint exposure, request validation, CORS, and log trace generation.",
      codeFocus: "@RestController mapping and @RequestBody TutorRequest deserialization.",
      files: ["TutorController.java", "TutorRequest.java"]
    },
    {
      title: "3. Service Logic & AI Gateway",
      subtitle: "Llama3Client.java (Multimodal Service)",
      description: "The Spring Service layer processes the parameters, injecting the student's study course. If a base64Image is present, it constructs a rich multi-part contents payload containing inlineData for the image alongside the text. It uses Spring's WebClient to issue a secure HTTP POST call to the Meta Llama 3 API REST endpoints.",
      role: "Multimodal prompt construction, API secret resolution, and WebClient HTTP client invocation.",
      codeFocus: "@Service bean and WebClient reactive request payload generation.",
      files: ["Llama3Client.java", "application.properties"]
    },
    {
      title: "4. LLM Grounding & Generation",
      subtitle: "Meta Llama 3 API Engine",
      description: "Meta Llama 3 accepts the engineered prompt containing the tutor identity guidelines, context, and student query. It reasons over the request, synthesizes a clear markdown explanation, formats three customized follow-up practice exercises, compiles everything inside a structured JSON layout, and returns it to the Java backend.",
      role: "Generative AI logic, context grounding, and dynamic exercise generation.",
      codeFocus: "Meta Llama 3 API token processing and response schema enforcement.",
      files: ["pom.xml"]
    },
    {
      title: "5. Payload Delivery & Rendering",
      subtitle: "TutorResponse DTO JSON Output",
      description: "The AnthropicClient service receives the AI JSON, parses it, structures it into a TutorResponse.java instance, and returns it to TutorController. The controller wraps this in a ResponseEntity.ok() which Spring serializes back to JSON over HTTP. The student's browser receives the packet, displays the markdown explanations with rich formatting, and lists the practice problems as clickable task items.",
      role: "JSON Serialization, network response dispatch, state updates, and Markdown typesetting.",
      codeFocus: "ResponseEntity wrapper returning TutorResponse DTO to client.",
      files: ["TutorResponse.java", "index.html"]
    }
  ];

  return (
    <div id="architecture-container" className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <Layers className="w-6 h-6 text-indigo-400" />
        <div>
          <h3 className="font-sans font-semibold text-lg text-slate-100">Java Spring Boot Flow Architecture</h3>
          <p className="text-xs text-slate-400">Interactive REST API request life cycle visualization</p>
        </div>
      </div>

      {/* Diagram nodes line */}
      <div className="grid grid-cols-5 gap-2 md:gap-4 mb-6 relative py-4 bg-slate-950/40 rounded-xl p-3 border border-slate-800/60 overflow-x-auto min-w-[500px]">
        {steps.map((step, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              id={`step-node-${idx}`}
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`relative flex flex-col items-center p-3 rounded-lg transition-all border cursor-pointer select-none text-center ${
                isSelected
                  ? "bg-indigo-950/50 border-indigo-500 shadow-lg shadow-indigo-900/20"
                  : "bg-slate-900 border-slate-800 hover:border-slate-700"
              }`}
            >
              {/* Connector line (absolute positioned) */}
              {idx < steps.length - 1 && (
                <div className="absolute top-1/2 left-full w-full h-[2px] bg-slate-800 z-0 hidden pointer-events-none md:block" style={{ width: 'calc(100% - 1.5rem)' }} />
              )}

              {/* Node Icon */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-sm mb-2 z-10 transition-all ${
                  isSelected ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/50" : "bg-slate-800 text-slate-400"
                }`}
              >
                {idx + 1}
              </div>

              {/* Node Label */}
              <div className="z-10">
                <span className={`text-[10px] uppercase tracking-wider font-semibold block ${isSelected ? "text-indigo-400" : "text-slate-500"}`}>
                  {step.title.split(".")[1]}
                </span>
                <span className="text-[9px] text-slate-400 block mt-0.5 truncate max-w-[80px] md:max-w-none">
                  {step.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Step Detail Card */}
      <div id="step-detail-card" className="flex-1 bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 md:p-5 flex flex-col md:flex-row gap-5">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-indigo-950 text-indigo-400 border border-indigo-800 px-2.5 py-0.5 rounded-full font-semibold">
              Layer {activeStep + 1}
            </span>
            <h4 className="font-sans font-bold text-slate-100 text-base">
              {steps[activeStep].title}
            </h4>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {steps[activeStep].description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-800/50 space-y-1">
              <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider block">Layer Responsibility</span>
              <span className="text-xs text-slate-300 block leading-normal">{steps[activeStep].role}</span>
            </div>
            <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-800/50 space-y-1">
              <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider block">Backend Java Signature</span>
              <span className="text-xs text-slate-300 block font-mono leading-normal">{steps[activeStep].codeFocus}</span>
            </div>
          </div>
        </div>

        {/* Involved Files sub-panel */}
        <div className="w-full md:w-56 bg-slate-900/70 border border-slate-800 rounded-lg p-3 flex flex-col justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-2">Related Project Files</span>
            <div className="space-y-1.5">
              {steps[activeStep].files.map((file, idx) => {
                const isJava = file.endsWith(".java");
                return (
                  <div key={idx} className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-slate-950/60 border border-slate-800 text-xs font-mono text-slate-300">
                    <Code2 className={`w-3.5 h-3.5 ${isJava ? "text-amber-400" : "text-sky-400"}`} />
                    <span className="truncate">{file}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 p-2 bg-indigo-950/30 border border-indigo-900/40 rounded text-[10px] text-indigo-300 flex items-start gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-indigo-400" />
            <p>This illustrates how a clean separation of concerns decouples user-facing layouts from the deep business/API integrations.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
