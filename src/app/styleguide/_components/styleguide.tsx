import Link from "next/link";
import { Inbox, Info, MoreHorizontal } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Change } from "@/components/ui/change";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TIERS, TierBadge, UnrankedBadge } from "@/components/portfolio/tier-badge";
import { formatEur, formatNumber, formatPct } from "@/lib/format";
import { CounterTextarea } from "./counter-textarea";
import { ToastDemo } from "./toast-demo";
import { VARIANTS, type Variant } from "./variants";

// Fictitious figures, labelled as such on the page (plan, rule 0.6).
const POSITIONS = [
  { symbol: "AIR", name: "Airbus", qty: "120", price: "171.42", change: 0.0123, weight: 0.206 },
  { symbol: "MC", name: "LVMH", qty: "-15", price: "642.10", change: -0.0231, weight: -0.096 },
  { symbol: "TTE", name: "TotalEnergies", qty: "300", price: "58.07", change: 0, weight: 0.174 },
  { symbol: "SU", name: "Schneider Electric", qty: "45", price: "236.85", change: 0.0412, weight: 0.107 },
] as const;

const SWATCHES = [
  ["Fond", "bg-background"],
  ["Texte", "bg-foreground"],
  ["Carte", "bg-card"],
  ["Primaire", "bg-primary"],
  ["Secondaire", "bg-secondary"],
  ["Atténué", "bg-muted"],
  ["Texte atténué", "bg-muted-foreground"],
  ["Accent", "bg-accent"],
  ["Bordure", "bg-border"],
  ["Hausse", "bg-gain"],
  ["Baisse", "bg-loss"],
  ["Danger", "bg-destructive"],
] as const;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 border-t border-border pt-8">
      <h2 id={id} className="font-heading text-xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Styleguide({ variant }: { variant: Variant }) {
  const meta = VARIANTS[variant];
  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-8 sm:px-6">
      <header className="grid gap-3">
        <nav aria-label="Variantes" className="flex flex-wrap gap-2 text-sm">
          {Object.entries(VARIANTS).map(([key, v]) => (
            <Link
              key={key}
              href={`/styleguide/${key}`}
              aria-current={key === variant ? "page" : undefined}
              className={cn(
                "rounded-md border border-border px-3 py-1.5",
                key === variant ? "bg-primary text-primary-foreground" : "hover:bg-accent",
              )}
            >
              {v.number}. {v.name}
            </Link>
          ))}
        </nav>
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Variante {meta.number} : {meta.name}
        </h1>
        <p className="max-w-2xl text-muted-foreground">{meta.description}</p>
      </header>

      <Section id="couleurs" title="Couleurs">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {SWATCHES.map(([label, cls]) => (
            <li key={label} className="grid gap-1.5 text-sm">
              <span aria-hidden className={cn("h-14 rounded-md border border-border", cls)} />
              {label}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="typographie" title="Typographie">
        <div className="grid gap-3">
          <p className="font-heading text-4xl font-semibold tracking-tight">Le débat sur $AIR</p>
          <p className="font-heading text-2xl font-semibold">Résultats annuels : marge en hausse</p>
          <p className="font-heading text-lg font-semibold">Thèse : la demande d’avions reste soutenue</p>
          <p className="max-w-prose leading-relaxed">
            Corps de texte. Une thèse claire tient en quelques phrases : ce que l’on achète, pourquoi le marché se
            trompe, ce qui ferait changer d’avis. Les chiffres s’alignent en colonnes pour se comparer d’un coup
            d’œil.
          </p>
          <p className="text-sm text-muted-foreground">Texte secondaire : publié il y a 3 heures par demo_alpha.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-border p-4">
            <p className="mb-2 text-sm font-medium">Chiffres tabulaires</p>
            <ul className="nums grid gap-0.5 text-right font-mono">
              {["1111.11", "98007.40", "-4321.55", "100000.00"].map((v) => (
                <li key={v}>{formatEur(v)}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-border p-4">
            <p className="mb-2 text-sm font-medium">Chiffres proportionnels (à éviter en colonne)</p>
            <ul className="grid gap-0.5 text-right [font-variant-numeric:proportional-nums]">
              {["1111.11", "98007.40", "-4321.55", "100000.00"].map((v) => (
                <li key={v}>{formatEur(v)}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="espacements" title="Espacements et rayons">
        <div className="flex flex-wrap items-end gap-4">
          {[1, 2, 3, 4, 6, 8].map((s) => (
            <div key={s} className="grid justify-items-center gap-1 text-xs text-muted-foreground">
              <span aria-hidden className="block bg-primary" style={{ width: s * 4, height: s * 4 }} />
              {s * 4} px
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          {(["rounded-sm", "rounded-md", "rounded-lg", "rounded-xl"] as const).map((r) => (
            <div key={r} className="grid justify-items-center gap-1 text-xs text-muted-foreground">
              <span aria-hidden className={cn("block size-14 border-2 border-primary bg-secondary", r)} />
              {r.replace("rounded-", "")}
            </div>
          ))}
        </div>
      </Section>

      <Section id="boutons" title="Boutons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Publier</Button>
          <Button variant="secondary">Brouillon</Button>
          <Button variant="outline">Annuler</Button>
          <Button variant="ghost">Répondre</Button>
          <Button variant="destructive">Signaler</Button>
          <Button variant="link">Voir la méthodologie</Button>
          <Button disabled>Indisponible</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Petit</Button>
          <Button>Normal</Button>
          <Button size="lg">Grand</Button>
          <Button size="icon" variant="outline" aria-label="Plus d’actions">
            <MoreHorizontal />
          </Button>
        </div>
      </Section>

      <Section id="champs" title="Champs">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label htmlFor={`${variant}-pseudo`} className="text-sm font-medium">
              Pseudo
            </label>
            <Input id={`${variant}-pseudo`} placeholder="demo_alpha" />
            <p className="text-xs text-muted-foreground">3 à 20 caractères : lettres minuscules, chiffres, _</p>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor={`${variant}-qty`} className="text-sm font-medium">
              Quantité
            </label>
            <Input id={`${variant}-qty`} inputMode="decimal" defaultValue="0" aria-invalid aria-describedby={`${variant}-qty-err`} />
            <p id={`${variant}-qty-err`} className="text-xs text-destructive">
              La quantité doit être supérieure à 0.
            </p>
          </div>
          <div className="grid gap-1.5">
            <span id={`${variant}-sector-label`} className="text-sm font-medium">
              Secteur
            </span>
            <Select defaultValue="industrie">
              <SelectTrigger aria-labelledby={`${variant}-sector-label`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="industrie">Industrie</SelectItem>
                <SelectItem value="luxe">Luxe</SelectItem>
                <SelectItem value="energie">Énergie</SelectItem>
                <SelectItem value="banques">Banques</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <CounterTextarea label="Thèse" max={2000} />
        </div>
      </Section>

      <Section id="cartes" title="Cartes et onglets">
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Champions industriels européens</CardTitle>
              <CardDescription>demo_alpha · portefeuille de démonstration</CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">Valeur</dt>
                  <dd className="nums text-lg font-semibold">{formatEur("108912.37")}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Rendement</dt>
                  <dd className="text-lg">
                    <Change value={0.0891} />
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Volatilité</dt>
                  <dd className="nums">{formatPct(0.1834)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Sharpe</dt>
                  <dd className="nums">{formatNumber(1.21, 2)}</dd>
                </div>
              </dl>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
              <TierBadge tier="or" />
              <span className="text-xs text-muted-foreground">Rang 18 sur 64</span>
            </CardFooter>
          </Card>
          <Tabs defaultValue="3M" className="rounded-xl border border-border p-4">
            <TabsList aria-label="Période du graphique">
              {["1M", "3M", "6M", "1A", "Max"].map((p) => (
                <TabsTrigger key={p} value={p}>
                  {p}
                </TabsTrigger>
              ))}
            </TabsList>
            {["1M", "3M", "6M", "1A", "Max"].map((p) => (
              <TabsContent key={p} value={p} className="grid place-items-center py-10 text-sm text-muted-foreground">
                Graphique {p} (V6)
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </Section>

      <Section id="tableau" title="Tableau">
        <div className="rounded-xl border border-border">
          <Table>
            <TableCaption className="pb-3">Positions fictives, cours de démonstration.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Valeur</TableHead>
                <TableHead className="text-right">Quantité</TableHead>
                <TableHead className="text-right">Cours</TableHead>
                <TableHead className="text-right">Jour</TableHead>
                <TableHead className="text-right">Poids</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {POSITIONS.map((p) => (
                <TableRow key={p.symbol}>
                  <TableCell>
                    <span className="font-mono font-semibold">${p.symbol}</span>{" "}
                    <span className="text-muted-foreground">{p.name}</span>
                    {p.qty.startsWith("-") && (
                      <Badge variant="outline" className="ml-2">
                        Vente à découvert
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="nums text-right">{formatNumber(Number(p.qty))}</TableCell>
                  <TableCell className="nums text-right">{formatEur(p.price)}</TableCell>
                  <TableCell className="text-right">
                    <Change value={p.change} />
                  </TableCell>
                  <TableCell className="nums text-right">{formatPct(p.weight, { decimals: 1 })}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>

      <Section id="superpositions" title="Info-bulle, dialogue, menu, notification">
        <div className="flex flex-wrap items-center gap-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">
                <Info /> Ratio de Sharpe
              </Button>
            </TooltipTrigger>
            <TooltipContent>Rendement annualisé divisé par la volatilité annualisée.</TooltipContent>
          </Tooltip>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Confirmer l’ordre</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirmer l’achat de 10 $AIR ?</DialogTitle>
                <DialogDescription>
                  L’ordre sera exécuté au cours de clôture du prochain jour de bourse. Coût estimé{" "}
                  <span className="nums">{formatEur("1714.20")}</span>, frais{" "}
                  <span className="nums">{formatEur("1.71")}</span>.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Annuler</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>Confirmer</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">demo_alpha</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
              <DropdownMenuItem>Profil</DropdownMenuItem>
              <DropdownMenuItem>Mes portefeuilles</DropdownMenuItem>
              <DropdownMenuItem>Paramètres</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Se déconnecter</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <ToastDemo />
        </div>
      </Section>

      <Section id="paliers" title="Paliers et hausse / baisse">
        <div className="flex flex-wrap items-center gap-2">
          {TIERS.map((t) => (
            <TierBadge key={t} tier={t} />
          ))}
          <UnrankedBadge days={42} required={60} />
        </div>
        <div className="flex flex-wrap items-center gap-6 text-lg">
          <Change value={0.0523} />
          <Change value={-0.0187} />
          <Change value={0} />
          <Change value={null} />
        </div>
        <p className="text-sm text-muted-foreground">
          Une variation se lit sans la couleur : flèche, signe et texte pour les lecteurs d’écran.
        </p>
      </Section>

      <Section id="etats" title="États vide et de chargement">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid place-items-center gap-2 rounded-xl border border-dashed border-border p-8 text-center">
            <Inbox aria-hidden className="size-8 text-muted-foreground" />
            <p className="font-medium">Aucun fil pour l’instant</p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Lancez la discussion sur cette valeur : une question, une thèse, un chiffre.
            </p>
            <Button size="sm" className="mt-2">
              Nouveau fil
            </Button>
          </div>
          <div className="grid gap-3 rounded-xl border border-border p-6" role="status" aria-busy="true" aria-label="Chargement">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        </div>
      </Section>

      <p className="border-t border-border pt-6 text-xs text-muted-foreground">
        Portefeuilles fictifs. Aucun conseil en investissement. Toutes les valeurs de cette page sont des données
        de démonstration.
      </p>
    </div>
  );
}
