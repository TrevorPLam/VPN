import { useGetStats, useListConnectionHistory } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity, Clock, Download, Upload, Globe, ShieldCheck } from "lucide-react";
import { format } from "date-fns";

export default function Stats() {
  const { data: stats, isLoading: statsLoading } = useGetStats();
  const { data: history, isLoading: historyLoading } = useListConnectionHistory();

  if (statsLoading || historyLoading) {
    return <div className="p-8 text-center text-muted-foreground">Loading analytics...</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto w-full space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Usage Analytics</h1>
        <p className="text-muted-foreground">Monitor your secure connection data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Data</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats ? ((stats.totalDownloadBytes + stats.totalUploadBytes) / 1024 / 1024 / 1024).toFixed(2) : "0.00"} GB
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Time Secured</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats ? (stats.totalSessionSeconds / 3600).toFixed(1) : "0.0"} Hours
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Sessions</CardTitle>
            <ShieldCheck className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.sessionsCount || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Favorite Location</CardTitle>
            <Globe className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.mostUsedCountry || "N/A"}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Preferred Protocol</CardTitle>
            <ShieldCheck className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.favoriteProtocol || "N/A"}</div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-bold mb-4">Connection History</h2>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Server</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Protocol</TableHead>
                <TableHead>Connected At</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead className="text-right">Data Transferred</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history?.map((session) => (
                <TableRow key={session.id}>
                  <TableCell className="font-medium">{session.serverName}</TableCell>
                  <TableCell>{session.country}</TableCell>
                  <TableCell>{session.protocol}</TableCell>
                  <TableCell>{format(new Date(session.connectedAt), "PPp")}</TableCell>
                  <TableCell>{(session.durationSeconds / 60).toFixed(1)} min</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Download className="w-3 h-3" /> {(session.downloadBytes / 1024 / 1024).toFixed(1)} MB
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Upload className="w-3 h-3" /> {(session.uploadBytes / 1024 / 1024).toFixed(1)} MB
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {!history?.length && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    No connection history available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
