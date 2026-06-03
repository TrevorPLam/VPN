import { useListServers, useConnect, getGetConnectionQueryKey } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function Servers() {
  const { data: servers, isLoading } = useListServers();
  const connect = useConnect();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleConnect = (serverId: number) => {
    connect.mutate({ data: { serverId } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetConnectionQueryKey() });
        toast({ title: "Connecting to server..." });
        setLocation("/dashboard");
      }
    });
  };

  if (isLoading) return <div className="p-8">Loading servers...</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Server Network</h1>
        <p className="text-muted-foreground">Global high-speed infrastructure.</p>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Location</TableHead>
              <TableHead>Server</TableHead>
              <TableHead>Protocol</TableHead>
              <TableHead>Load</TableHead>
              <TableHead>Ping</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {servers?.map((server) => (
              <TableRow key={server.id}>
                <TableCell>
                  <div className="font-medium">{server.country}</div>
                  <div className="text-xs text-muted-foreground">{server.city}</div>
                </TableCell>
                <TableCell>
                  {server.name}
                  {server.isRecommended && <Badge className="ml-2 bg-primary/20 text-primary border-0">Recommended</Badge>}
                </TableCell>
                <TableCell>{server.protocol}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 rounded-full bg-secondary overflow-hidden">
                      <div 
                        className={`h-full ${server.load > 80 ? 'bg-destructive' : server.load > 50 ? 'bg-yellow-500' : 'bg-primary'}`} 
                        style={{ width: `${server.load}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{server.load}%</span>
                  </div>
                </TableCell>
                <TableCell>{server.ping} ms</TableCell>
                <TableCell className="text-right">
                  <Button variant="secondary" size="sm" onClick={() => handleConnect(server.id)}>
                    Connect
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
