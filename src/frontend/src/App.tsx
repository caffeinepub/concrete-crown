import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import {
  Building2,
  ChevronDown,
  Crosshair,
  Crown,
  Eye,
  Flame,
  Loader2,
  LogIn,
  LogOut,
  MapPin,
  Shield,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import {
  type DistrictOwnership,
  GangAffiliation,
  useCreateOrUpdateProfile,
  useDistrictOwnerships,
  useInitializeDistricts,
  useMyProfile,
  useSetChosenEnding,
  useTopPlayers,
} from "./hooks/useQueries";

// ─── Constants ───────────────────────────────────────────────────────────────

const GANG_DISPLAY_NAMES: Record<GangAffiliation, string> = {
  [GangAffiliation.ninthCircle]: "The Ninth Circle",
  [GangAffiliation.syndicate]: "The Syndicate",
  [GangAffiliation.ghostCircuit]: "Ghost Circuit",
  [GangAffiliation.graveUnion]: "Grave Union",
  [GangAffiliation.marrowCrew]: "Marrow Crew",
  [GangAffiliation.chromeSaints]: "Chrome Saints",
  [GangAffiliation.losHijosDelfuego]: "Los Hijos del Fuego",
};

const ENDINGS = [
  { id: "kingpin", label: "Crime Kingpin" },
  { id: "corporate", label: "Corporate Overlord" },
  { id: "lonewolf", label: "Lone Wolf Tyrant" },
  { id: "burn", label: "Burn It Down" },
];

// ─── Stagger animation variants ──────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ─── Section Header Component ────────────────────────────────────────────────

function SectionHeader({
  title,
  subtitle,
  accentColor = "ember",
}: {
  title: string;
  subtitle?: string;
  accentColor?: "ember" | "cyan";
}) {
  return (
    <div className="text-center mb-14">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`h-[2px] w-16 mx-auto mb-5 ${accentColor === "ember" ? "bg-ember glow-ember" : "bg-cyan-neon glow-cyan"}`}
      />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="heading-industrial text-4xl md:text-5xl lg:text-6xl text-foreground mb-5 leading-none"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="section-subtitle-label"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

// ─── Hero Section ────────────────────────────────────────────────────────────

function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/nova-virex-hero.dim_1600x800.jpg')",
        }}
      />
      {/* Dark overlays for cinematic depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/50 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-crack opacity-30" />

      {/* Neon scan line — clipped to lower 60% to avoid overlapping logo */}
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-neon to-transparent opacity-30"
        animate={{ top: ["60%", "100%", "60%"] }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{ position: "absolute" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6"
        >
          <img
            src="/assets/generated/concrete-crown-logo-transparent.dim_800x300.png"
            alt="Concrete Crown"
            className="w-full max-w-lg mx-auto drop-shadow-2xl"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-mono text-cyan-neon text-sm md:text-base tracking-[0.2em] uppercase mb-5 glow-text-cyan"
        >
          "Nova Virex doesn't forgive. It just decides who survives."
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-foreground/80 text-base md:text-lg max-w-2xl leading-relaxed mb-10 font-body"
        >
          Concrete Crown is a gritty open-world action-adventure set in a
          sprawling modern metropolis ruled by rival gangs. You start as a
          low-level recruit in a struggling street gang and rise through
          shifting alliances, betrayals, and brutal territory wars.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button
            data-ocid="hero.choose_gang_button"
            onClick={() => scrollTo("gangs")}
            className="btn-ember-cta bg-ember hover:bg-ember-bright text-white font-display font-black tracking-[0.18em] uppercase px-10 py-3.5 h-auto text-sm border-0"
          >
            <Crown className="mr-2 h-4 w-4" />
            Choose Your Gang
          </Button>
          <Button
            data-ocid="hero.view_city_button"
            onClick={() => scrollTo("districts")}
            variant="ghost"
            className="btn-cyan-outline text-cyan-neon font-display font-bold tracking-[0.18em] uppercase px-10 py-3.5 h-auto text-sm"
          >
            <MapPin className="mr-2 h-4 w-4" />
            View the City
          </Button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="font-mono text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── District Card ────────────────────────────────────────────────────────────

const DISTRICT_DATA = [
  {
    name: "Glassport Heights",
    gang: GangAffiliation.syndicate,
    description:
      "Corporate skyscrapers, luxury penthouses, private security forces.",
    business: "White-collar crime",
    icon: Building2,
  },
  {
    name: "Neon Row",
    gang: GangAffiliation.chromeSaints,
    description: "Clubs, braindance dens, underground cyber-markets.",
    business: "Digital warfare",
    icon: Zap,
  },
  {
    name: "Docklands",
    gang: GangAffiliation.marrowCrew,
    description: "Shipping containers, smuggling routes, black-market imports.",
    business: "Black-market imports",
    icon: Shield,
  },
  {
    name: "Barrio Rojo",
    gang: GangAffiliation.losHijosDelfuego,
    description: "Street art, family-run businesses, community loyalty.",
    business: "Community loyalty",
    icon: Flame,
  },
  {
    name: "Iron Ward",
    gang: GangAffiliation.graveUnion,
    description: "Abandoned factories and fight pits.",
    business: "Underground combat",
    icon: Crosshair,
  },
  {
    name: "Sub-Zero Towers",
    gang: GangAffiliation.ghostCircuit,
    description: "High-rise slums and data farms.",
    business: "Digital territory control",
    icon: Eye,
  },
  {
    name: "Old Town",
    gang: null,
    description:
      "Historically gang-neutral zone — slowly becoming a battleground.",
    business: "All factions",
    icon: MapPin,
  },
];

function DistrictCard({
  index,
  district,
  ownership,
}: {
  index: number;
  district: (typeof DISTRICT_DATA)[number];
  ownership?: DistrictOwnership;
}) {
  const Icon = district.icon;
  const gangName = ownership
    ? (GANG_DISPLAY_NAMES[ownership.controllingGang] ?? "Contested")
    : district.gang
      ? GANG_DISPLAY_NAMES[district.gang]
      : "Contested";
  const controlPct = ownership ? Number(ownership.controlPercent) : 0;

  return (
    <motion.div
      data-ocid={`districts.card.${index}`}
      variants={itemVariants}
      className="group relative bg-card border border-border rounded p-5 hover:border-ember/50 transition-all duration-300 hover:bg-card/80"
      style={{
        boxShadow: "inset 0 1px 0 oklch(1 0 0 / 0.04)",
      }}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-muted rounded">
            <Icon className="h-4 w-4 text-ember" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base uppercase tracking-wider text-foreground leading-tight">
              {district.name}
            </h3>
            <span className="text-[11px] font-mono text-cyan-neon/80 tracking-wide">
              {gangName}
            </span>
          </div>
        </div>
        <Badge
          variant="outline"
          className="text-[10px] font-mono border-border text-muted-foreground shrink-0 ml-2"
        >
          {district.business}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
        {district.description}
      </p>

      {ownership ? (
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono text-muted-foreground">
            <span>CONTROL</span>
            <span className="text-ember">{controlPct}%</span>
          </div>
          <Progress
            value={controlPct}
            className="h-1 bg-muted [&>div]:bg-ember [&>div]:transition-all [&>div]:duration-700"
          />
          <div className="flex justify-between text-[10px] font-mono text-muted-foreground/60 mt-1">
            <span>INCOME / TURN</span>
            <span>₦{Number(ownership.incomePerTurn).toLocaleString()}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono text-muted-foreground">
            <span>CONTROL</span>
            <span className="text-muted-foreground/40">—</span>
          </div>
          <div className="h-1 bg-muted rounded-full" />
        </div>
      )}
    </motion.div>
  );
}

function DistrictsSection() {
  const { data: ownerships, isLoading } = useDistrictOwnerships();

  const getOwnership = (districtName: string) =>
    ownerships?.find(
      (o) => o.districtName.toLowerCase() === districtName.toLowerCase(),
    );

  return (
    <section
      id="districts"
      data-ocid="districts.section"
      className="py-24 px-6 section-divider concrete-bg"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="The City: Nova Virex"
          subtitle="7 districts · 6 gangs · one crown"
          accentColor="cyan"
        />

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 overflow-hidden rounded border border-border/50"
          style={{ boxShadow: "0 0 40px oklch(0.82 0.18 195 / 0.08)" }}
        >
          <img
            src="/assets/generated/nova-virex-map.dim_900x700.jpg"
            alt="Nova Virex City Map"
            className="w-full object-cover max-h-96"
          />
        </motion.div>

        {/* District cards grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {["d1", "d2", "d3", "d4", "d5", "d6", "d7"].map((k) => (
              <Skeleton key={k} className="h-44 rounded bg-muted" />
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {DISTRICT_DATA.map((district, i) => (
              <DistrictCard
                key={district.name}
                index={i + 1}
                district={district}
                ownership={getOwnership(district.name)}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ─── Gangs Section ────────────────────────────────────────────────────────────

const GANG_DATA = [
  {
    name: "The Syndicate",
    district: "Glassport Heights",
    tagline: "Power through influence",
    style: "Corporate manipulation",
    trait: "White-collar crime lords",
    members: "340+",
    blocks: "4 blocks",
    glow: "gang-glow-gold",
    stripe: "gang-stripe-gold",
    accentClass: "text-yellow-400",
    borderClass: "border-yellow-900/30",
    dotClass: "bg-yellow-400",
    taglineBorderColor: "oklch(0.75 0.17 85 / 0.45)",
  },
  {
    name: "Chrome Saints",
    district: "Neon Row",
    tagline: "Flesh is obsolete",
    style: "Cyber-enhanced combat",
    trait: "Body modification obsession",
    members: "210+",
    blocks: "3 blocks",
    glow: "gang-glow-cyan",
    stripe: "gang-stripe-cyan",
    accentClass: "text-cyan-400",
    borderClass: "border-cyan-900/30",
    dotClass: "bg-cyan-400",
    taglineBorderColor: "oklch(0.82 0.18 195 / 0.45)",
  },
  {
    name: "Marrow Crew",
    district: "Docklands",
    tagline: "Old blood never dries",
    style: "Brutal street brawling",
    trait: "Maritime roots",
    members: "280+",
    blocks: "3 blocks",
    glow: "gang-glow-navy",
    stripe: "gang-stripe-navy",
    accentClass: "text-blue-400",
    borderClass: "border-blue-900/30",
    dotClass: "bg-blue-500",
    taglineBorderColor: "oklch(0.45 0.1 240 / 0.45)",
  },
  {
    name: "Los Hijos del Fuego",
    district: "Barrio Rojo",
    tagline: "Familia over empire",
    style: "Street fighting with tradition",
    trait: "Community-first loyalty",
    members: "400+",
    blocks: "4 blocks",
    glow: "gang-glow-red",
    stripe: "gang-stripe-red",
    accentClass: "text-orange-400",
    borderClass: "border-orange-900/30",
    dotClass: "bg-orange-400",
    taglineBorderColor: "oklch(0.62 0.22 25 / 0.45)",
  },
  {
    name: "Grave Union",
    district: "Iron Ward",
    tagline: "Chaos is the only truth",
    style: "Industrial pit fighting",
    trait: "Anarchist philosophy",
    members: "190+",
    blocks: "2 blocks",
    glow: "gang-glow-green",
    stripe: "gang-stripe-green",
    accentClass: "text-green-400",
    borderClass: "border-green-900/30",
    dotClass: "bg-green-500",
    taglineBorderColor: "oklch(0.5 0.15 150 / 0.45)",
  },
  {
    name: "Ghost Circuit",
    district: "Sub-Zero Towers",
    tagline: "Control without presence",
    style: "Digital / hacking warfare",
    trait: "No physical territory needed",
    members: "120+",
    blocks: "City-wide",
    glow: "gang-glow-blue",
    stripe: "gang-stripe-blue",
    accentClass: "text-indigo-400",
    borderClass: "border-indigo-900/30",
    dotClass: "bg-indigo-400",
    taglineBorderColor: "oklch(0.65 0.2 230 / 0.45)",
  },
];

function GangCard({
  gang,
  index,
}: {
  gang: (typeof GANG_DATA)[number];
  index: number;
}) {
  return (
    <motion.div
      data-ocid={`gangs.card.${index}`}
      variants={itemVariants}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`group relative bg-card border-t border-r border-b ${gang.borderClass} ${gang.stripe} rounded overflow-hidden cursor-default transition-all duration-300 ${gang.glow}`}
      style={{ boxShadow: "inset 0 1px 0 oklch(1 0 0 / 0.04)" }}
    >
      {/* Card inner padding */}
      <div className="p-6">
        {/* Header row: name + membership/territory badge */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3
            className={`font-display font-black text-xl uppercase tracking-wide leading-none ${gang.accentClass}`}
          >
            {gang.name}
          </h3>
          {/* Accent dot indicator */}
          <div
            className={`w-2 h-2 rounded-full ${gang.dotClass} opacity-60 group-hover:opacity-100 transition-opacity mt-1 shrink-0`}
          />
        </div>

        {/* District label */}
        <p className="font-mono text-[10px] text-muted-foreground mb-3 tracking-[0.2em] uppercase">
          {gang.district}
        </p>

        {/* Tagline — styled italic block with gang-color left border */}
        <blockquote
          className="text-foreground/85 text-sm italic mb-4 leading-relaxed pl-3 py-0.5"
          style={{
            borderLeft: `2px solid ${gang.taglineBorderColor}`,
          }}
        >
          &#8220;{gang.tagline}&#8221;
        </blockquote>

        {/* Stats row */}
        <div className="flex items-center gap-3 mb-4">
          <Badge
            variant="outline"
            className={`text-[10px] font-mono border-current/25 ${gang.accentClass} bg-transparent px-2 py-0`}
          >
            {gang.members} members
          </Badge>
          <Badge
            variant="outline"
            className="text-[10px] font-mono border-border text-muted-foreground bg-transparent px-2 py-0"
          >
            {gang.blocks}
          </Badge>
        </div>

        {/* Attributes */}
        <div className="space-y-2 text-xs border-t border-border/40 pt-3">
          <div className="flex items-start gap-2">
            <span className="text-muted-foreground font-mono uppercase tracking-wider w-14 shrink-0 mt-px">
              Style
            </span>
            <span className="text-foreground/80 leading-snug">
              {gang.style}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-muted-foreground font-mono uppercase tracking-wider w-14 shrink-0 mt-px">
              Trait
            </span>
            <span className="text-foreground/80 leading-snug">
              {gang.trait}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function GangsSection() {
  return (
    <section
      id="gangs"
      data-ocid="gangs.section"
      className="py-24 px-6 section-divider"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="The Gangs of Nova Virex"
          subtitle="Six powers. One city. Zero mercy."
          accentColor="ember"
        />

        {/* Gang emblems image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 overflow-hidden rounded border border-border/40"
        >
          <img
            src="/assets/generated/gang-emblems.dim_900x600.jpg"
            alt="Gang Emblems"
            className="w-full object-cover max-h-72"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {GANG_DATA.map((gang, i) => (
            <GangCard key={gang.name} gang={gang} index={i + 1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Systems Section ──────────────────────────────────────────────────────────

const SYSTEMS_DATA = [
  {
    icon: Users,
    title: "Dynamic Gang System",
    description:
      "Every gang is a living organism. Coups, betrayals, and shifting alliances reshape the city around your choices.",
    stat: "6+ factions",
  },
  {
    icon: Building2,
    title: "Territory & Economy",
    description:
      "Capture districts. Run nightclubs, weapon trades, hack farms. Defend or watch your empire crumble.",
    stat: "7 districts",
  },
  {
    icon: TrendingUp,
    title: "Reputation & Loyalty",
    description:
      "Two meters. Gang Loyalty determines survival. Street Reputation shapes the world's reaction to you.",
    stat: "Dual meter system",
  },
  {
    icon: Shield,
    title: "Adaptive Law Enforcement",
    description:
      "5 escalation levels. From patrol officers to citywide lockdown. Police can turn your own crew against you.",
    stat: "5 threat levels",
  },
];

function SystemsSection() {
  return (
    <section
      id="systems"
      data-ocid="systems.section"
      className="py-24 px-6 section-divider grid-crack bg-void/50"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="How Nova Virex Works"
          subtitle="Four systems. Infinite consequences."
          accentColor="cyan"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {SYSTEMS_DATA.map((system, i) => {
            const Icon = system.icon;
            return (
              <motion.div
                key={system.title}
                data-ocid={`systems.card.${i + 1}`}
                variants={itemVariants}
                className="group relative bg-card border border-border rounded p-7 hover:border-cyan-neon/40 transition-all duration-300"
                whileHover={{ y: -4 }}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-neon/30 to-transparent group-hover:via-cyan-neon/60 transition-all duration-300" />

                <div className="flex items-start gap-5">
                  <div className="p-3 bg-muted rounded border border-border group-hover:border-cyan-neon/30 transition-colors shrink-0">
                    <Icon className="h-6 w-6 text-cyan-neon" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-display font-bold text-xl uppercase tracking-wide text-foreground">
                        {system.title}
                      </h3>
                      <span className="font-mono text-[10px] text-ember bg-ember/10 border border-ember/20 px-2 py-0.5 rounded-full">
                        {system.stat}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {system.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Endings Section ──────────────────────────────────────────────────────────

const ENDINGS_DATA = [
  {
    icon: Crown,
    number: "01",
    title: "Crime Kingpin",
    description:
      "Unite or crush every gang. Become the undisputed ruler of Nova Virex. Police negotiate. Relationships burn.",
    cost: "Personal relationships",
    color: "ember",
    borderClass: "hover:border-ember/60",
    iconClass: "text-ember",
    glowClass: "hover:shadow-neon-ember",
  },
  {
    icon: Building2,
    number: "02",
    title: "Corporate Overlord",
    description:
      "Legitimize the empire. Real estate, politics, security firms. You become what you once hated.",
    cost: "Your identity",
    color: "gold",
    borderClass: "hover:border-yellow-500/60",
    iconClass: "text-yellow-400",
    glowClass: "",
  },
  {
    icon: Crosshair,
    number: "03",
    title: "Lone Wolf Tyrant",
    description:
      "Betray all factions. Rule through fear. No loyalty — only dominance.",
    cost: "Everyone you knew",
    color: "red",
    borderClass: "hover:border-red-500/60",
    iconClass: "text-red-400",
    glowClass: "",
  },
  {
    icon: Flame,
    number: "04",
    title: "Burn It Down",
    description:
      "Expose corruption. Trigger mass unrest. Destroy the gang ecosystem entirely. The city destabilizes — but breathes free.",
    cost: "The city's stability",
    color: "cyan",
    borderClass: "hover:border-cyan-neon/60",
    iconClass: "text-cyan-neon",
    glowClass: "hover:shadow-neon-cyan",
  },
];

function EndingsSection() {
  return (
    <section
      id="endings"
      data-ocid="endings.section"
      className="py-24 px-6 section-divider"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="How Your Story Ends"
          subtitle="Every choice narrows the path. Four endings. No clean ones."
          accentColor="ember"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {ENDINGS_DATA.map((ending, i) => {
            const Icon = ending.icon;
            return (
              <motion.div
                key={ending.title}
                data-ocid={`endings.card.${i + 1}`}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.01 }}
                className={`group relative bg-card border border-border rounded p-7 transition-all duration-300 ${ending.borderClass} ${ending.glowClass}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 bg-muted rounded border border-border group-hover:border-current/30 transition-colors ${ending.iconClass}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-5xl font-black text-muted-foreground/15 group-hover:text-muted-foreground/35 transition-colors leading-none mt-1">
                    {ending.number}
                  </span>
                </div>

                <h3
                  className={`font-display font-black text-2xl uppercase tracking-wide mb-3 leading-tight ${ending.iconClass}`}
                >
                  {ending.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {ending.description}
                </p>

                <div className="flex items-center gap-2 text-xs font-mono border-t border-border/40 pt-3">
                  <span className="text-muted-foreground/50 uppercase tracking-wider">
                    COST:
                  </span>
                  <span className="text-muted-foreground">{ending.cost}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Profile Section ──────────────────────────────────────────────────────────

function ProfileSection() {
  const { login, clear, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { data: profile, isLoading: isLoadingProfile } = useMyProfile();
  const { data: topPlayers, isLoading: isLoadingLeaderboard } = useTopPlayers();
  const createProfile = useCreateOrUpdateProfile();
  const setEnding = useSetChosenEnding();

  const [name, setName] = useState("");
  const [gangAffiliation, setGangAffiliation] = useState<GangAffiliation>(
    GangAffiliation.ninthCircle,
  );
  const [selectedEnding, setSelectedEnding] = useState("");

  // Pre-fill form when profile loads
  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setGangAffiliation(profile.gangAffiliation);
      if (profile.chosenEnding) setSelectedEnding(profile.chosenEnding);
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await createProfile.mutateAsync({ name: name.trim(), gangAffiliation });
      toast.success("Recruit registered. Welcome to Nova Virex.");
    } catch {
      toast.error("Failed to register. Try again.");
    }
  };

  const handleSetEnding = async () => {
    if (!selectedEnding) return;
    try {
      await setEnding.mutateAsync(selectedEnding);
      toast.success("Your ending has been set. The city remembers.");
    } catch {
      toast.error("Failed to set ending.");
    }
  };

  return (
    <section
      id="profile"
      data-ocid="profile.section"
      className="py-24 px-6 section-divider grid-crack bg-void/30"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Join the City"
          subtitle="Register your recruit. Choose your allegiance."
          accentColor="ember"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Profile Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-card border border-border rounded p-7">
              <h3 className="font-display font-bold uppercase tracking-wide text-foreground mb-6 flex items-center gap-2">
                <Users className="h-5 w-5 text-ember" />
                Recruit Registration
              </h3>

              {isInitializing ? (
                <div className="space-y-3">
                  <Skeleton className="h-10 bg-muted" />
                  <Skeleton className="h-10 bg-muted" />
                  <Skeleton className="h-10 bg-muted" />
                </div>
              ) : !identity ? (
                <div className="text-center py-10">
                  <div className="mb-4 text-muted-foreground text-sm font-mono">
                    Authentication required to enter Nova Virex
                  </div>
                  <Button
                    onClick={login}
                    disabled={isLoggingIn}
                    className="bg-ember hover:bg-ember-bright text-white font-display font-bold tracking-widest uppercase glow-ember"
                  >
                    {isLoggingIn ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <LogIn className="mr-2 h-4 w-4" />
                    )}
                    {isLoggingIn ? "Connecting..." : "Connect Identity"}
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Logged-in header */}
                  <div className="flex items-center justify-between p-3 bg-muted/50 border border-border rounded">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="font-mono text-xs text-muted-foreground">
                        CONNECTED
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clear}
                      className="text-muted-foreground hover:text-destructive h-7 text-xs"
                    >
                      <LogOut className="h-3 w-3 mr-1" />
                      Disconnect
                    </Button>
                  </div>

                  {isLoadingProfile ? (
                    <div className="space-y-3">
                      <Skeleton className="h-10 bg-muted" />
                      <Skeleton className="h-10 bg-muted" />
                    </div>
                  ) : (
                    <>
                      {/* Existing profile display */}
                      {profile && (
                        <div className="p-4 bg-muted/30 border border-ember/20 rounded space-y-2">
                          <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-3">
                            Current Profile
                          </div>
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <span className="text-muted-foreground font-mono text-xs">
                                NAME
                              </span>
                              <p className="text-foreground font-bold">
                                {profile.name}
                              </p>
                            </div>
                            <div>
                              <span className="text-muted-foreground font-mono text-xs">
                                GANG
                              </span>
                              <p className="text-ember font-bold text-xs">
                                {GANG_DISPLAY_NAMES[profile.gangAffiliation]}
                              </p>
                            </div>
                            <div>
                              <span className="text-muted-foreground font-mono text-xs">
                                REPUTATION
                              </span>
                              <p className="text-cyan-neon font-bold font-mono">
                                {Number(
                                  profile.reputationScore,
                                ).toLocaleString()}
                              </p>
                            </div>
                            <div>
                              <span className="text-muted-foreground font-mono text-xs">
                                LOYALTY
                              </span>
                              <p className="text-foreground font-bold font-mono">
                                {Number(profile.loyaltyScore).toLocaleString()}
                              </p>
                            </div>
                            {profile.chosenEnding && (
                              <div className="col-span-2">
                                <span className="text-muted-foreground font-mono text-xs">
                                  CHOSEN ENDING
                                </span>
                                <p className="text-ember font-bold text-xs">
                                  {ENDINGS.find(
                                    (e) => e.id === profile.chosenEnding,
                                  )?.label ?? profile.chosenEnding}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Create/Update form */}
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                          <Label
                            htmlFor="recruit-name"
                            className="font-mono text-xs uppercase tracking-wider text-muted-foreground"
                          >
                            Recruit Name
                          </Label>
                          <Input
                            id="recruit-name"
                            data-ocid="profile.name_input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your street name..."
                            className="bg-input border-border text-foreground font-mono placeholder:text-muted-foreground/40 focus:border-ember focus:ring-ember/30"
                            maxLength={50}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label
                            htmlFor="gang-select"
                            className="font-mono text-xs uppercase tracking-wider text-muted-foreground"
                          >
                            Gang Affiliation
                          </Label>
                          <Select
                            value={gangAffiliation}
                            onValueChange={(v) =>
                              setGangAffiliation(v as GangAffiliation)
                            }
                          >
                            <SelectTrigger
                              id="gang-select"
                              data-ocid="profile.gang_select"
                              className="bg-input border-border text-foreground font-mono focus:border-ember focus:ring-ember/30"
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-popover border-border">
                              {Object.entries(GANG_DISPLAY_NAMES).map(
                                ([value, label]) => (
                                  <SelectItem
                                    key={value}
                                    value={value}
                                    className="font-mono text-sm text-foreground focus:bg-muted focus:text-ember"
                                  >
                                    {label}
                                  </SelectItem>
                                ),
                              )}
                            </SelectContent>
                          </Select>
                        </div>

                        <Button
                          type="submit"
                          data-ocid="profile.submit_button"
                          disabled={createProfile.isPending || !name.trim()}
                          className="w-full bg-ember hover:bg-ember-bright text-white font-display font-bold tracking-widest uppercase glow-ember disabled:opacity-50"
                        >
                          {createProfile.isPending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          ) : null}
                          {createProfile.isPending
                            ? "Registering..."
                            : profile
                              ? "Update Profile"
                              : "Register Recruit"}
                        </Button>
                      </form>

                      {/* Set ending (only after profile exists) */}
                      {profile && (
                        <div className="pt-4 border-t border-border space-y-3">
                          <Label className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            Set Your Ending
                          </Label>
                          <div className="flex gap-2">
                            <Select
                              value={selectedEnding}
                              onValueChange={setSelectedEnding}
                            >
                              <SelectTrigger
                                data-ocid="profile.ending_select"
                                className="bg-input border-border text-foreground font-mono focus:border-cyan-neon flex-1"
                              >
                                <SelectValue placeholder="Choose your path..." />
                              </SelectTrigger>
                              <SelectContent className="bg-popover border-border">
                                {ENDINGS.map((e) => (
                                  <SelectItem
                                    key={e.id}
                                    value={e.id}
                                    className="font-mono text-sm text-foreground focus:bg-muted focus:text-cyan-neon"
                                  >
                                    {e.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Button
                              data-ocid="profile.save_ending_button"
                              onClick={handleSetEnding}
                              disabled={setEnding.isPending || !selectedEnding}
                              variant="outline"
                              className="border-cyan-neon/50 text-cyan-neon hover:bg-cyan-neon/10 font-mono text-xs tracking-widest shrink-0"
                            >
                              {setEnding.isPending ? (
                                <Loader2 className="h-3 w-3 animate-spin" />
                              ) : (
                                "LOCK IN"
                              )}
                            </Button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-ocid="leaderboard.section"
          >
            <div className="bg-card border border-border rounded p-7">
              <h3 className="font-display font-bold uppercase tracking-wide text-foreground mb-6 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-400" />
                Top Recruits
              </h3>

              {isLoadingLeaderboard ? (
                <div className="space-y-3">
                  {["l1", "l2", "l3", "l4", "l5"].map((k) => (
                    <Skeleton key={k} className="h-12 bg-muted rounded" />
                  ))}
                </div>
              ) : !topPlayers || topPlayers.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground font-mono text-sm">
                  <div className="text-2xl mb-2 opacity-30">—</div>
                  No recruits yet. Be the first.
                </div>
              ) : (
                <div className="space-y-2">
                  {topPlayers.slice(0, 10).map((player, i) => (
                    <div
                      key={player.id.toString()}
                      data-ocid={`leaderboard.item.${i + 1}`}
                      className={`flex items-center gap-4 p-3 rounded border transition-colors ${
                        i === 0
                          ? "border-yellow-500/30 bg-yellow-500/5"
                          : i === 1
                            ? "border-steel/30 bg-muted/30"
                            : i === 2
                              ? "border-amber-700/30 bg-muted/20"
                              : "border-border/50 hover:border-border"
                      }`}
                    >
                      <span
                        className={`font-mono font-black text-sm w-6 text-center ${
                          i === 0
                            ? "text-yellow-400"
                            : i === 1
                              ? "text-muted-foreground"
                              : i === 2
                                ? "text-amber-600"
                                : "text-muted-foreground/40"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-foreground truncate">
                          {player.name}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground truncate">
                          {GANG_DISPLAY_NAMES[player.gangAffiliation]}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-sm text-ember font-bold">
                          {Number(player.reputationScore).toLocaleString()}
                        </p>
                        <p className="font-mono text-[10px] text-muted-foreground">
                          REP
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-border bg-void">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-muted-foreground font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="text-ember font-black tracking-widest uppercase">
            Concrete Crown
          </span>
          <span className="text-border">·</span>
          <span>© {new Date().getFullYear()} Nova Virex Interactive</span>
        </div>
        <div className="flex items-center gap-1">
          <span>Built with</span>
          <span className="text-red-400 mx-1">♥</span>
          <span>using</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-neon hover:text-cyan-neon/80 transition-colors ml-1 underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const initializeDistricts = useInitializeDistricts();
  const hasInitialized = useRef(false);

  const { mutateAsync: doInitialize } = initializeDistricts;
  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      void doInitialize();
    }
  }, [doInitialize]);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-void/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="font-display font-black text-sm uppercase tracking-[0.15em] text-foreground glow-text-ember">
            <span className="text-ember">Concrete</span> Crown
          </div>
          <div className="hidden md:flex items-center gap-6">
            {[
              { label: "City", id: "districts" },
              { label: "Gangs", id: "gangs" },
              { label: "Systems", id: "systems" },
              { label: "Endings", id: "endings" },
              { label: "Join", id: "profile" },
            ].map((item) => (
              <button
                type="button"
                key={item.id}
                data-ocid={`nav.${item.id}.link`}
                onClick={() =>
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="font-mono text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main>
        <HeroSection />
        <DistrictsSection />
        <GangsSection />
        <SystemsSection />
        <EndingsSection />
        <ProfileSection />
      </main>

      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </div>
  );
}
