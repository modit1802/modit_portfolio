import Link from "next/link";
import { ArrowUpRight, Microscope, ScanSearch } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Research() {
  return (
    <section className="section section-research" id="research">
      <div className="container">
        <Reveal><SectionHeading index="05" eyebrow="CURRENT RESEARCH INTEREST" title="Exploring what makes an image authentic." description="An ongoing research direction in image-level AI-based image forgery detection and multimedia forensics." /></Reveal>
        <Reveal>
          <div className="research-panel">
            <div className="research-visual">
              <div className="scan-frame"><div className="scan-corner scan-corner-tl" /><div className="scan-corner scan-corner-tr" /><div className="scan-corner scan-corner-bl" /><div className="scan-corner scan-corner-br" /><div className="scan-crosshair"><ScanSearch size={34} strokeWidth={1.2} /></div><div className="scan-line" /></div>
              <span className="research-visual-caption">IMAGE FORENSICS / RESEARCH</span>
            </div>
            <div className="research-copy">
              <div className="research-kicker"><Microscope size={15} /> RESEARCH DIRECTION</div>
              <h3>AI-Based Image Forgery Detection & Multimedia Forensics</h3>
              <p>I&apos;m interested in image-level methods that distinguish authentic images from manipulated or AI-generated content. Areas I&apos;m exploring include robust visual representations, frequency-domain cues, feature fusion, and generalisation across datasets and generation methods.</p>
              <div className="research-topics"><span>Computer Vision</span><span>Vision Transformers</span><span>Image Authenticity</span><span>Generalisation</span></div>
              <Link href="/projects/ai-image-forensics" className="text-link">Explore research direction <ArrowUpRight size={16} /></Link>
              <p className="research-disclaimer">This is an ongoing research interest, not a claim of a completed model or published result.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
