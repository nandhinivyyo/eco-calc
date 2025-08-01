import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Search, Filter } from "lucide-react";
import { getRankings, getStatistics, RankingResponse, StatisticsResponse } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

interface UserRanking {
  rank: number;
  id: string;
  name: string;
  institute: string;
  department: string;
  year: string;
  age: number;
  carbonFootprint: number;
}

const RankingsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [instituteFilter, setInstituteFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [rankings, setRankings] = useState<UserRanking[]>([]);
  const [statistics, setStatistics] = useState<StatisticsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [rankingsData, statsData] = await Promise.all([
          getRankings(),
          getStatistics()
        ]);
        
        // Convert API response to UserRanking format
        const formattedRankings: UserRanking[] = rankingsData.map(item => ({
          rank: item.rank,
          id: item.userId,
          name: item.name,
          institute: item.institute,
          department: item.department,
          year: item.year,
          age: item.age,
          carbonFootprint: Math.round(item.totalEmissions)
        }));
        
        setRankings(formattedRankings);
        setStatistics(statsData);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load rankings data",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [toast]);

  // Extract unique values for filters
  const institutes = Array.from(new Set(rankings.map(r => r.institute))).sort();
  const departments = Array.from(new Set(rankings.map(r => r.department))).sort();
  const years = Array.from(new Set(rankings.map(r => r.year))).sort();

  const filteredRankings = rankings.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesInstitute = !instituteFilter || instituteFilter === "all" || user.institute === instituteFilter;
    const matchesDepartment = !departmentFilter || departmentFilter === "all" || user.department === departmentFilter;
    const matchesYear = !yearFilter || yearFilter === "all" || user.year === yearFilter;

    return matchesSearch && matchesInstitute && matchesDepartment && matchesYear;
  });

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-muted-foreground">#{rank}</span>;
    }
  };

  const getFootprintBadge = (footprint: number) => {
    if (footprint < 2500) {
      return <Badge className="bg-success text-success-foreground">Excellent</Badge>;
    } else if (footprint < 3000) {
      return <Badge variant="secondary">Good</Badge>;
    } else {
      return <Badge variant="destructive">Needs Improvement</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Carbon Footprint Rankings
            </h1>
            <p className="text-xl text-muted-foreground">
              See how you compare with others in reducing carbon emissions
            </p>
          </div>

          {/* Filters */}
          {!isLoading && rankings.length > 0 && (
            <Card className="shadow-nature-md mb-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-primary" />
                  <span>Filter Rankings</span>
                </CardTitle>
                <CardDescription>
                  Filter results by search term, institute, department, or year
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="relative lg:col-span-2">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name or ID..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  
                  <Select value={instituteFilter} onValueChange={setInstituteFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Institutes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Institutes</SelectItem>
                      {institutes.map(institute => (
                        <SelectItem key={institute} value={institute}>
                          {institute}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {departments.map(department => (
                        <SelectItem key={department} value={department}>
                          {department}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={yearFilter} onValueChange={setYearFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Years" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Years</SelectItem>
                      {years.map(year => (
                        <SelectItem key={year} value={year}>
                          Year {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Loading State */}
          {isLoading && (
            <Card className="shadow-nature-md mb-8">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">Loading rankings...</p>
              </CardContent>
            </Card>
          )}

          {/* Empty State */}
          {!isLoading && rankings.length === 0 && (
            <Card className="shadow-nature-md mb-8">
              <CardContent className="p-8 text-center">
                <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No Rankings Yet</h3>
                <p className="text-muted-foreground mb-4">Be the first to calculate your carbon footprint!</p>
                <a href="/calculate" className="text-primary hover:underline">Start Calculating →</a>
              </CardContent>
            </Card>
          )}

          {/* Top 3 Spotlight */}
          {!isLoading && filteredRankings.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {filteredRankings.slice(0, 3).map((user, index) => (
                <Card key={user.id} className={`shadow-nature-lg ${index === 0 ? 'ring-2 ring-primary' : ''}`}>
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      {getRankIcon(user.rank)}
                    </div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{user.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">ID: {user.id}</p>
                    <p className="text-2xl font-bold text-primary mb-2">{user.carbonFootprint} kg</p>
                    {getFootprintBadge(user.carbonFootprint)}
                    <div className="mt-4 space-y-1 text-xs text-muted-foreground">
                      <p>{user.institute}</p>
                      <p>{user.department} • Year {user.year}</p>
                      <p>Age: {user.age}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Full Rankings Table */}
          {!isLoading && filteredRankings.length > 0 && (
            <Card className="shadow-nature-lg">
              <CardHeader>
                <CardTitle>Complete Rankings</CardTitle>
                <CardDescription>
                  Showing {filteredRankings.length} users sorted by lowest carbon footprint
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">Rank</TableHead>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Institute</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Year</TableHead>
                        <TableHead>Age</TableHead>
                        <TableHead className="text-right">Carbon Footprint</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRankings.map((user) => (
                        <TableRow key={user.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">
                            <div className="flex items-center justify-center">
                              {getRankIcon(user.rank)}
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-sm">{user.id}</TableCell>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell className="text-sm">{user.institute}</TableCell>
                          <TableCell className="text-sm">{user.department}</TableCell>
                          <TableCell className="text-center">{user.year}</TableCell>
                          <TableCell className="text-center">{user.age}</TableCell>
                          <TableCell className="text-right font-bold">
                            {user.carbonFootprint} kg CO₂
                          </TableCell>
                          <TableCell>
                            {getFootprintBadge(user.carbonFootprint)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Statistics */}
          {!isLoading && statistics && (
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <Card className="shadow-nature-md">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-foreground mb-2">Average Footprint</h3>
                  <p className="text-2xl font-bold text-primary">
                    {Math.round(statistics.averageEmissions)} kg
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-nature-md">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-foreground mb-2">Best Performance</h3>
                  <p className="text-2xl font-bold text-success">
                    {Math.round(statistics.bestPerformance)} kg
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-nature-md">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-foreground mb-2">Total Users</h3>
                  <p className="text-2xl font-bold text-primary">{statistics.totalUsers}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RankingsPage;