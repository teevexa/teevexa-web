import { Link } from "react-router-dom";
import { ArrowRight, BellRing, FileBarChart, Gauge, Github, GitPullRequest, Radio, ShieldAlert, Siren } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import { IOT_CUSTODIAN_REPO } from "@/lib/links";

const features = [
  { icon: Radio, title: "Device telemetry monitoring", desc: "Devices send authenticated, per-device telemetry over HTTPS: a generic JSON ingestion path, not tied to one hardware vendor." },
  { icon: Gauge, title: "Real anomaly detection, two layers", desc: "A per-device statistical baseline (EWMA) flags unusual readings fast, backed by a genuine isolation-forest model trained per device type, not static thresholds." },
  { icon: Siren, title: "Incident management", desc: "A real lifecycle (new, investigating, resolved) with assignment, escalation, comments and fleet-wide correlation." },
  { icon: ShieldAlert, title: "CVE intelligence", desc: "Live lookups against the National Vulnerability Database, matched to each device's vendor, product and firmware version." },
  { icon: BellRing, title: "Alert routing", desc: "Native delivery to Slack, PagerDuty and Opsgenie, filtered by severity per channel." },
  { icon: FileBarChart, title: "Reports", desc: "PDF and CSV reports: security summaries, device performance, anomaly history and SOC2/ISO27001/NIST compliance mapping." },
];

const IoTCustodian = () => (
  <>
    <SEO route="/iot-custodian" />

    <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero overflow-hidden">
      <div className="container mx-auto text-center relative z-10 animate-fade-in py-24">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-widest text-primary">Open source · MIT · by Teevexa</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"><span className="gradient-text">IoT Custodian</span></h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          Real-time device monitoring, anomaly detection and incident response for organisations running a fleet of connected devices, built to tell you when something looks wrong and help you work out why.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="px-8" asChild>
            <a href={IOT_CUSTODIAN_REPO} target="_blank" rel="noopener noreferrer"><Github className="mr-2" size={18} /> View on GitHub</a>
          </Button>
          <Button size="lg" variant="outline" className="px-8" asChild>
            <a href={`${IOT_CUSTODIAN_REPO}/issues`} target="_blank" rel="noopener noreferrer"><GitPullRequest className="mr-2" size={18} /> Contribute</a>
          </Button>
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto">
        <SectionHeading label="What's inside" title="Monitoring built for a real device fleet" description="Self-hosted device monitoring that doesn't assume an enterprise IoT platform budget." />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-card border border-border shadow-sm rounded-lg p-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4"><f.icon className="text-primary" size={22} /></div>
              <h3 className="font-display font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground max-w-2xl mx-auto text-center leading-relaxed">
          What it deliberately doesn't do: IoT Custodian receives telemetry; it doesn't send commands to devices.
          There's no remote restart or reconfiguration channel, by design, and no support for a specific wire
          protocol (MQTT, CoAP, Zigbee, Bluetooth, LoRa, Modbus) yet. Its own Device Management screen says so directly, not just this page.
        </p>
      </div>
    </section>

    <section className="section-card py-16">
      <div className="container mx-auto text-center">
        <SectionHeading label="Contribute" title="Built in the open: join in" description="IoT Custodian is licensed under MIT. Star the repo, pick up an issue, or help close the biggest gap: there's no automated test suite yet." />
        <ol className="mt-10 text-left space-y-3 max-w-xl mx-auto text-sm text-muted-foreground list-decimal pl-5">
          <li>Fork the repository and clone it locally.</li>
          <li>Browse open issues, or open one to discuss an idea.</li>
          <li>Create a branch, make your change and add tests where you can.</li>
          <li>Open a pull request; we review every one.</li>
        </ol>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild><a href={IOT_CUSTODIAN_REPO} target="_blank" rel="noopener noreferrer"><Github className="mr-2" size={16} /> teevexa/iot-custodian</a></Button>
          <Button variant="outline" asChild><Link to="/open-source">More open-source projects <ArrowRight className="ml-2" size={16} /></Link></Button>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">Want help deploying or customising IoT Custodian for your fleet? <Link to="/contact" className="text-primary hover:underline">Talk to the Teevexa team</Link>.</p>
      </div>
    </section>
  </>
);

export default IoTCustodian;
