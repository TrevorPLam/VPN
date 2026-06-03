import { useGetConnection, useConnect, useDisconnect, getGetConnectionQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, ShieldAlert, ShieldCheck, Power, Activity } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { data: connection, isLoading } = useGetConnection({ query: { refetchInterval: 3000 } });
  const connect = useConnect();
  const disconnect = useDisconnect();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const isConnected = connection?.status === "connected";
  const isConnecting = connection?.status === "connecting";

  const handleToggle = () => {
    if (isConnected) {
      disconnect.mutate(undefined, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetConnectionQueryKey() });
          toast({ title: "Disconnected" });
        }
      });
    } else {
      // Connect to a recommended server (1 as default)
      connect.mutate({ data: { serverId: 1 } }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetConnectionQueryKey() });
          toast({ title: "Connecting..." });
        }
      });
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Loading cockpit...</div>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto w-full space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="flex flex-col items-center justify-center p-8 border-primary/20 bg-primary/5">
          <div className="relative mb-8">
            <div className={`absolute inset-0 rounded-full blur-2xl opacity-20 ${isConnected ? 'bg-primary' : 'bg-muted'}`} />
            <Button
              variant={isConnected ? "default" : "secondary"}
              size="icon"
              className={`w-32 h-32 rounded-full border-4 ${isConnected ? 'border-primary' : 'border-muted'} shadow-2xl transition-all duration-500`}
              onClick={handleToggle}
              disabled={isConnecting}
            >
              <Power className={`w-12 h-12 ${isConnected ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
            </Button>
          </div>
          <h2 className="text-2xl font-bold mb-2">
            {isConnecting ? "Connecting..." : isConnected ? "Protected" : "Unprotected"}
          </h2>
          <p className="text-muted-foreground text-center">
            {isConnected ? `Connected to ${connection.serverName} (${connection.country})` : "Your connection is exposed."}
          </p>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Current IP</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-mono">{connection?.ip || "---.---.---.---"}</div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Download</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold">
                  {connection?.downloadBytes ? (connection.downloadBytes / 1024 / 1024).toFixed(2) : "0.00"} MB
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold">
                  {connection?.uploadBytes ? (connection.uploadBytes / 1024 / 1024).toFixed(2) : "0.00"} MB
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
