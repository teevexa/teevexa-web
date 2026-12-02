import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search, Users } from "lucide-react";
import { WAITLIST_PRODUCTS, type WaitlistProductSlug } from "@/components/WaitlistDialog";

interface WaitlistRow {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  role: string | null;
  message: string | null;
  created_at: string;
}

/**
 * Each product's waitlist lives in its own table and its own tab — deliberately not merged
 * into one combined list, so one product's signups are never confused with another's.
 */
function ProductWaitlistTable({ slug }: { slug: WaitlistProductSlug }) {
  const { table } = WAITLIST_PRODUCTS[slug];
  const [rows, setRows] = useState<WaitlistRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    supabase
      .from(table)
      .select("id, full_name, email, phone, role, message, created_at")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setRows((data as WaitlistRow[]) || []);
        setLoading(false);
      });

    const channel = supabase
      .channel(`${table}-realtime`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table },
        (payload) => setRows((prev) => [payload.new as WaitlistRow, ...prev]))
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [table]);

  const filtered = rows.filter((r) => {
    const q = search.toLowerCase();
    return !search || r.full_name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Badge variant="outline">{rows.length} total</Badge>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-14 rounded-lg bg-muted animate-pulse" />)}</div>
      ) : filtered.length === 0 ? (
        <Card className="bg-card border border-border shadow-sm">
          <CardContent className="py-12 text-center">
            <Users className="mx-auto text-muted-foreground mb-4" size={40} />
            <p className="text-muted-foreground">No signups yet.</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-card border border-border shadow-sm overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Joined</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.full_name}</TableCell>
                  <TableCell className="text-sm">{r.email}</TableCell>
                  <TableCell className="text-sm">{r.phone || "–"}</TableCell>
                  <TableCell className="text-sm">{r.role || "–"}</TableCell>
                  <TableCell className="text-sm max-w-xs truncate" title={r.message || ""}>{r.message || "–"}</TableCell>
                  <TableCell className="text-sm whitespace-nowrap">
                    {new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}

const AdminWaitlist = () => (
  <div className="space-y-6 animate-fade-in">
    <h1 className="font-display font-bold text-2xl">Product Waitlists</h1>
    <p className="text-sm text-muted-foreground -mt-4">
      Each product keeps its own, separate waitlist table. Switch tabs to see a different product's signups.
    </p>

    <Tabs defaultValue="teeflow">
      <TabsList>
        {(Object.keys(WAITLIST_PRODUCTS) as WaitlistProductSlug[]).map((slug) => (
          <TabsTrigger key={slug} value={slug}>{WAITLIST_PRODUCTS[slug].name}</TabsTrigger>
        ))}
      </TabsList>
      {(Object.keys(WAITLIST_PRODUCTS) as WaitlistProductSlug[]).map((slug) => (
        <TabsContent key={slug} value={slug} className="mt-4">
          <ProductWaitlistTable slug={slug} />
        </TabsContent>
      ))}
    </Tabs>
  </div>
);

export default AdminWaitlist;
