import { useEffect, useRef, useCallback } from "react";
import mermaid from "mermaid";
import { Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const chartDefinition = `flowchart TD
    A["Leaf Image Input"] --> B["Image Quality Validation"]
    B --> C["Resize (380×380 / 384×384)"]
    C --> D["Normalization (ImageNet Mean & Std)"]
    D --> E["Noise Reduction / Illumination Correction"]
    E --> F["Preprocessed Image Output"]

    style A fill:#ffffff,stroke:#000000,color:#000
    style B fill:#ffffff,stroke:#000000,color:#000
    style C fill:#ffffff,stroke:#000000,color:#000
    style D fill:#ffffff,stroke:#000000,color:#000
    style E fill:#ffffff,stroke:#000000,color:#000
    style F fill:#ffffff,stroke:#000000,color:#000
`;

const SystemFlowchart = () => {
  const mermaidRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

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
          const { svg } = await mermaid.render("system-flowchart-svg", chartDefinition);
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
    a.download = "system-working-flowchart.svg";
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const downloadPNG = useCallback(() => {
    const svgEl = mermaidRef.current?.querySelector("svg");
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const svgBase64 = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));

    img.onload = () => {
      const scale = 3;
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0);
      }
      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = "system-working-flowchart.png";
      a.click();
    };
    img.src = svgBase64;
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-4xl mb-6">
        <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Button>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-center">
        Image Preprocessing Pipeline
      </h1>
      <p className="text-muted-foreground mb-8 text-center max-w-2xl text-sm">
        Image acquisition and preprocessing workflow prior to hybrid EfficientNet–ViT feature extraction.
      </p>

      <div className="w-full max-w-5xl overflow-x-auto rounded-xl border border-border bg-card shadow-lg p-6 mb-8">
        <div ref={mermaidRef} className="flex justify-center min-h-[400px] items-center" />
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <Button onClick={downloadPNG} className="gap-2">
          <Download className="w-4 h-4" /> Download PNG
        </Button>
        <Button onClick={downloadSVG} variant="outline" className="gap-2">
          <Download className="w-4 h-4" /> Download SVG
        </Button>
      </div>
    </div>
  );
};

export default SystemFlowchart;
