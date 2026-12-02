import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

/**
 * One dedicated table per product, deliberately — never a single shared table with a
 * "product" column. This keeps every product's signups structurally separate: a bug in one
 * form, or a mistaken query, cannot mix one product's data into another's.
 */
export const WAITLIST_PRODUCTS = {
  teeflow: { name: "TeeFlow", table: "teeflow_waitlist" },
  teeconnect: { name: "TeeConnect", table: "teeconnect_waitlist" },
  teeservice: { name: "TeeService", table: "teeservice_waitlist" },
  teeschool: { name: "TeeSchool", table: "teeschool_waitlist" },
  teefleet: { name: "TeeFleet", table: "teefleet_waitlist" },
} as const;

export type WaitlistProductSlug = keyof typeof WAITLIST_PRODUCTS;

interface WaitlistDialogProps {
  product: WaitlistProductSlug;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const emptyForm = { fullName: "", email: "", phone: "", role: "", message: "" };

export function WaitlistDialog({ product, open, onOpenChange }: WaitlistDialogProps) {
  const { toast } = useToast();
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const { name: productName, table } = WAITLIST_PRODUCTS[product];

  const set = (field: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      // Reset after the close animation so the form is blank next time it opens.
      setTimeout(() => { setForm(emptyForm); setDone(false); }, 200);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      toast({ title: "Name and email are required", variant: "destructive" });
      return;
    }
    setSubmitting(true);

    const { error } = await supabase.from(table).insert({
      full_name: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim() || null,
      role: form.role.trim() || null,
      message: form.message.trim() || null,
    });

    if (error) {
      setSubmitting(false);
      toast({ title: "Couldn't submit", description: "Please try again in a moment.", variant: "destructive" });
      return;
    }

    // Best-effort: notifies every admin in-app and emails the admin inbox. Never blocks the
    // success state on this — the signup itself is already safely recorded above.
    supabase.functions.invoke("notify-admin", {
      body: {
        type: "waitlist_signup",
        data: { full_name: form.fullName.trim(), email: form.email.trim(), product: productName },
      },
    }).catch(() => { /* non-fatal */ });

    setSubmitting(false);
    setDone(true);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {done ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto text-success mb-4" size={40} />
            <h3 className="font-display font-bold text-lg mb-2">You're on the list</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Thanks for your interest in {productName}. We'll reach out as there's something real to show you.
            </p>
            <Button className="mt-6" onClick={() => handleOpenChange(false)}>Close</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Join the {productName} waitlist</DialogTitle>
              <DialogDescription>
                A couple of details so we can reach out when there's something real to show you (no account needed).
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <div className="space-y-1.5">
                <Label htmlFor="wl-name">Full name</Label>
                <Input id="wl-name" value={form.fullName} onChange={set("fullName")} required maxLength={100} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="wl-email">Email</Label>
                <Input id="wl-email" type="email" value={form.email} onChange={set("email")} required maxLength={254} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="wl-phone">Phone (optional)</Label>
                  <Input id="wl-phone" type="tel" value={form.phone} onChange={set("phone")} maxLength={30} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="wl-role">Your role (optional)</Label>
                  <Input id="wl-role" placeholder="e.g. Owner, Manager" value={form.role} onChange={set("role")} maxLength={100} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="wl-message">Anything relevant about your business? (optional)</Label>
                <Textarea id="wl-message" rows={3} value={form.message} onChange={set("message")} maxLength={1000} />
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? <Loader2 className="mr-2 animate-spin" size={16} /> : null}
                Join the Waitlist
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
