import { useEffect, useRef, useCallback } from "react";
import mermaid from "mermaid";
import flowchartImage from "@/assets/proposed-flowchart.png";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const chartDefinition = `flowchart TD
    A([🌾 Start]) --> B[Select Crop Type]
    B --> C[Upload Crop Leaf Image]
    C --> D["Preprocess Image\\n(Resize, Normalize)"]
    D --> E["AI Analysis\\n(EfficientNet-B4 / ViT)"]
    E --> F{Disease Detected?}

    F -->|No| G["✅ Healthy Crop\\nNo Disease Found"]
    G --> L

    F -->|Yes| H["🔍 Identify Disease\\nConfidence Score & Severity"]
    H --> I["📋 Generate Report\\nSymptoms, Treatment & Prevention"]
    I --> J["💾 Store Diagnosis\\nin Database"]
    J --> K{"Need More Help?"}

    K -->|Yes| L["💬 AI Chatbot\\n(Multilingual: EN / HI / TE / TA)"]
    K -->|No| M([🏁 End])
    L --> N["🎤 Voice / Text Input"]
    N --> O["AI Generates Response\\n(Context-Aware)"]
    O --> P{"Another Question?"}
    P -->|Yes| N
    P -->|No| M

    style A fill:#4ade80,stroke:#16a34a,color:#000
    style M fill:#f87171,stroke:#dc2626,color:#000
    style G fill:#86efac,stroke:#22c55e,color:#000
    style H fill:#fbbf24,stroke:#d97706,color:#000
    style E fill:#60a5fa,stroke:#2563eb,color:#fff
    style L fill:#a78bfa,stroke:#7c3aed,color:#fff
    style J fill:#38bdf8,stroke:#0284c7,color:#000
`;

const Flowchart = () => {
  const mermaidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      themeVariables: {
        primaryColor: "#22c55e",
        primaryTextColor: "#000",
        primaryBorderColor: "#16a34a",
        lineColor: "#64748b",
        secondaryColor: "#f0fdf4",
        tertiaryColor: "#f8fafc",
        fontFamily: "inherit",
        fontSize: "14px",
      },
      flowchart: {
        htmlLabels: true,
        curve: "basis",
        padding: 15,
        nodeSpacing: 30,
        rankSpacing: 40,
      },
    });

    const renderChart = async () => {
      if (mermaidRef.current) {
        mermaidRef.current.innerHTML = "";
        try {
          const { svg } = await mermaid.render("flowchart-svg", chartDefinition);
          mermaidRef.current.innerHTML = svg;
        } catch {
          mermaidRef.current.innerHTML = "<p class='text-destructive'>Failed to render flowchart.</p>";
        }
      }
    };

    renderChart();
  }, []);

  const downloadSVG = useCallback(() => {
    const svgEl = mermaidRef.current?.querySelector("svg");
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "project-flowchart.svg";
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-10 px-4">
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
        System Flowchart
      </h1>
      <p className="text-muted-foreground mb-8 text-center max-w-2xl">
        How our Context-Aware Plant Health Advisory System works — from image upload to AI-powered diagnosis and multilingual chatbot assistance.
      </p>

      {/* Interactive Mermaid Flowchart */}
      <div className="w-full max-w-4xl overflow-x-auto rounded-xl border border-border bg-card shadow-lg p-6 mb-10">
        <div ref={mermaidRef} className="flex justify-center min-h-[300px] items-center" />
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-10">
        <Button onClick={downloadSVG} variant="outline" className="gap-2">
          <Download className="w-4 h-4" /> Download SVG
        </Button>
        <a
          href={flowchartImage}
          download="proposed-flowchart.png"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition text-sm"
        >
          <Download className="w-4 h-4" /> Download Methodology PNG
        </a>
      </div>

      {/* Original static image */}
      <div className="w-full max-w-3xl">
        <h2 className="text-xl font-semibold text-foreground mb-4 text-center">Proposed Methodology Diagram</h2>
        <img
          src={flowchartImage}
          alt="Proposed Flowchart for Context-Aware Plant Health Advisory System"
          className="w-full rounded-lg shadow-lg border border-border"
        />
      </div>
    </div>
  );
};

export default Flowchart;
