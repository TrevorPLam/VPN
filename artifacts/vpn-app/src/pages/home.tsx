import { Shield, Lock, Zap, Globe, CheckCircle2, ShieldCheck, Cpu } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useListCountries, useListServers, useHealthCheck } from "@workspace/api-client-react";

export default function Home() {
  const { data: countries } = useListCountries();
  const { data: servers } = useListServers();
  const { data: health } = useHealthCheck();

  const totalServers = servers?.length || "5000+";
  const totalCountries = countries?.length || "60+";

  return (
    <div className="min-h-screen w-full bg-background text-foreground dark selection:bg-primary/30">
      <header className="px-6 py-4 flex items-center justify-between border-b border-border/10 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <Shield className="w-6 h-6" />
          <span>NordShield</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
          <a href="#network" className="text-muted-foreground hover:text-foreground transition-colors">Network</a>
          <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono mr-4">
            <div className={`w-2 h-2 rounded-full ${health?.status === 'ok' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
            <span className="text-muted-foreground">SYSTEM {health?.status === 'ok' ? 'OPERATIONAL' : 'DEGRADED'}</span>
          </div>
          <Link href="/dashboard">
            <Button>Launch Cockpit</Button>
          </Link>
        </div>
      </header>
      
      <main>
        {/* Hero Section */}
        <section className="relative py-32 px-6 overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto space-y-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              Next-Generation VPN Protocol
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1]">
              Invisible.<br />
              Invincible.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                NordShield.
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
              Military-grade encryption meets aerospace performance. Reclaim your digital sovereignty with zero compromise.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Link href="/dashboard">
                <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-full shadow-[0_0_40px_-10px] shadow-primary hover:shadow-primary/50 transition-all">
                  Initialize Connection
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold rounded-full bg-background/50 backdrop-blur-md">
                View Server Network
              </Button>
            </div>
          </div>
        </section>

        {/* Live Stats Section */}
        <section className="py-12 border-y border-border/50 bg-muted/20 backdrop-blur-sm relative z-20">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-primary">{totalServers}</div>
              <div className="text-sm font-medium text-muted-foreground tracking-widest uppercase">Global Servers</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-primary">{totalCountries}</div>
              <div className="text-sm font-medium text-muted-foreground tracking-widest uppercase">Countries</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-primary">10 Gbps</div>
              <div className="text-sm font-medium text-muted-foreground tracking-widest uppercase">Network Speed</div>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-primary">Zero</div>
              <div className="text-sm font-medium text-muted-foreground tracking-widest uppercase">Logs Kept</div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Engineered for dominance.</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Every component is optimized to deliver maximum security with zero latency overhead.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">Quantum-Resistant</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    AES-256-GCM encryption paired with forward secrecy ensures your data remains impenetrable.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">WireGuard Native</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Built ground-up on WireGuard for sub-millisecond cryptographic handshakes and massive throughput.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">RAM-Only Servers</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our entire infrastructure runs exclusively on volatile memory. A reboot wipes everything forever.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Network Section */}
        <section id="network" className="py-24 px-6 bg-muted/10 relative overflow-hidden">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Worldwide presence.<br />Local speeds.</h2>
              <p className="text-lg text-muted-foreground">
                Connect to {totalServers} servers in {totalCountries} countries. Our proprietary routing algorithm automatically selects the lowest-latency path for your packets.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> <span>Dedicated 10Gbps uplinks</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> <span>Obfuscated servers for restrictive regions</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> <span>Double VPN for journalists and activists</span></li>
              </ul>
              <div className="pt-4">
                <Link href="/servers">
                  <Button variant="outline" className="rounded-full">Browse all locations</Button>
                </Link>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-square max-w-[500px] rounded-full border border-primary/20 flex items-center justify-center relative bg-background/50">
                <Globe className="w-48 h-48 text-primary/40 animate-spin-slow" style={{ animationDuration: '20s' }} />
                
                {/* Decorative server blips */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px] shadow-primary animate-pulse" />
                <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px] shadow-primary animate-pulse delay-75" />
                <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_12px] shadow-primary animate-pulse delay-150" />
                <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px] shadow-primary animate-pulse delay-300" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">Ready to go dark?</h2>
            <p className="text-xl text-muted-foreground">
              Join the elite tier of digital privacy. Setup takes less than 60 seconds.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="h-16 px-10 text-xl font-bold rounded-full shadow-[0_0_40px_-10px] shadow-primary hover:shadow-primary/50 transition-all">
                Initialize NordShield
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-border/10 bg-background text-center text-muted-foreground">
        <div className="flex items-center justify-center gap-2 font-bold text-xl text-foreground mb-6">
          <Shield className="w-6 h-6 text-primary" />
          <span>NordShield</span>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} NordShield Security Networks. All rights reserved.</p>
      </footer>
    </div>
  );
}
