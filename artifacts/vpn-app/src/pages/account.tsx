import { useGetAccount, useUpdateAccount, getGetAccountQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Shield, User, Crown, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import { format } from "date-fns";

export default function Account() {
  const { data: account, isLoading } = useGetAccount();
  const updateAccount = useUpdateAccount();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (account) {
      setName(account.name);
      setEmail(account.email);
    }
  }, [account]);

  const handleUpdate = () => {
    updateAccount.mutate({ data: { name, email } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetAccountQueryKey() });
        toast({ title: "Account updated successfully" });
      }
    });
  };

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Loading account details...</div>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Account Settings</h1>
        <p className="text-muted-foreground">Manage your NordShield profile and subscription.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Profile Information
              </CardTitle>
              <CardDescription>Update your personal details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="max-w-md bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="max-w-md bg-background/50"
                />
              </div>
              <Button onClick={handleUpdate} disabled={updateAccount.isPending}>
                {updateAccount.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-primary" />
                Subscription
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm font-medium text-muted-foreground mb-1">Current Plan</div>
                <div className="text-2xl font-bold uppercase tracking-wider text-primary">
                  {account?.plan}
                </div>
              </div>
              {account?.planExpiresAt && (
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-1">Expires</div>
                  <div className="font-medium">
                    {format(new Date(account.planExpiresAt), "PPP")}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Usage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Devices</span>
                  <span className="font-medium">{account?.devicesConnected} / {account?.maxDevices}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                  <div 
                    className="h-full bg-primary" 
                    style={{ width: `${((account?.devicesConnected || 0) / (account?.maxDevices || 1)) * 100}%` }}
                  />
                </div>
              </div>

              {account?.dataLimitBytes !== null && (
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Data Limit</span>
                    <span className="font-medium">
                      {((account?.dataUsedBytes || 0) / 1024 / 1024 / 1024).toFixed(1)} GB / 
                      {((account?.dataLimitBytes || 1) / 1024 / 1024 / 1024).toFixed(1)} GB
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                    <div 
                      className="h-full bg-primary" 
                      style={{ width: `${((account?.dataUsedBytes || 0) / (account?.dataLimitBytes || 1)) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
