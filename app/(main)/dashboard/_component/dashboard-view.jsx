"use client";

import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  BriefcaseIcon,
  LineChart,
  TrendingUp,
  TrendingDown,
  Brain,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useTranslation } from "@/hooks/useTranslation";

const DashboardView = ({ insights }) => {
  const { t } = useTranslation();
  const [isMounted, setIsMounted] = useState(false);
  const [formattedDates, setFormattedDates] = useState({
    lastUpdated: "",
    nextUpdate: ""
  });

  // Ensure component is mounted before formatting dates to prevent hydration issues
  useEffect(() => {
    setIsMounted(true);
    if (insights) {
      setFormattedDates({
        lastUpdated: format(new Date(insights.lastUpdated), "dd/MM/yyyy"),
        nextUpdate: formatDistanceToNow(new Date(insights.nextUpdate), { addSuffix: true })
      });
    }
  }, [insights]);

  // Transform salary data for the chart
  const salaryData = insights.salaryRanges.map((range) => ({
    name: range.role,
    min: range.min / 1000,
    max: range.max / 1000,
    median: range.median / 1000,
  }));

  const getDemandLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case "high":
        return "bg-success";
      case "medium":
        return "bg-warning";
      case "low":
        return "bg-destructive";
      default:
        return "bg-muted-foreground";
    }
  };

  const getMarketOutlookInfo = (outlook) => {
    switch (outlook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-success" };
      case "neutral":
        return { icon: LineChart, color: "text-highlight" };
      case "negative":
        return { icon: TrendingDown, color: "text-destructive" };
      default:
        return { icon: LineChart, color: "text-muted-foreground" };
    }
  };

  const OutlookIcon = getMarketOutlookInfo(insights.marketOutlook).icon;
  const outlookColor = getMarketOutlookInfo(insights.marketOutlook).color;

  // Don't render until mounted to prevent hydration issues
  if (!isMounted) {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div className="flex justify-between items-center">
          <Badge variant="outline" className="text-xs sm:text-sm">{t("common.loading")}</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium">{t("common.loading")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-base sm:text-lg lg:text-2xl font-bold">...</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex justify-between items-center">
        <Badge variant="outline" className="text-xs sm:text-sm">Last updated: {formattedDates.lastUpdated}</Badge>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">
              Market Outlook
            </CardTitle>
            <OutlookIcon className={`h-3 w-3 sm:h-4 sm:w-4 ${outlookColor}`} />
          </CardHeader>
          <CardContent>
            <div className="text-base sm:text-lg lg:text-2xl font-bold">{insights.marketOutlook}</div>
            <p className="text-xs text-muted-foreground">
              Next update {formattedDates.nextUpdate}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">
              Industry Growth
            </CardTitle>
            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-base sm:text-lg lg:text-2xl font-bold">
              {insights.growthRate.toFixed(1)}%
            </div>
            <Progress value={insights.growthRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Demand Level</CardTitle>
            <BriefcaseIcon className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-base sm:text-lg lg:text-2xl font-bold">{insights.demandLevel}</div>
            <div
              className={`h-2 w-full rounded-full mt-2 ${getDemandLevelColor(
                insights.demandLevel
              )}`}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Top Skills</CardTitle>
            <Brain className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1">
              {insights.topSkills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {insights.topSkills.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{insights.topSkills.length - 3} more
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Salary Ranges Chart */}
      <Card className="col-span-1 sm:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle className="text-sm sm:text-base md:text-lg lg:text-xl">Salary Ranges by Role</CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Displaying minimum, median, and maximum salaries (in thousands)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] xl:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#252840" vertical={false} />
                <XAxis dataKey="name" fontSize={12} stroke="#9b9eb8" tickLine={false} axisLine={{ stroke: "#252840" }} />
                <YAxis fontSize={12} stroke="#9b9eb8" tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: "rgba(139,116,255,0.08)" }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-popover border border-border rounded-xl p-3 shadow-xl">
                          <p className="font-medium text-sm">{label}</p>
                          {payload.map((item) => (
                            <p key={item.name} className="text-xs">
                              {item.name}: ${item.value}K
                            </p>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: "#9b9eb8", paddingTop: 8 }} />
                <Bar dataKey="min" fill="#3b3f63" radius={[6, 6, 0, 0]} name="Min Salary (K)" />
                <Bar dataKey="median" fill="#8b74ff" radius={[6, 6, 0, 0]} name="Median Salary (K)" />
                <Bar dataKey="max" fill="#2dd4bf" radius={[6, 6, 0, 0]} name="Max Salary (K)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Industry Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm sm:text-base md:text-lg">Key Industry Trends</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Current trends shaping the industry
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 sm:space-y-3 lg:space-y-4">
              {insights.keyTrends.map((trend, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="h-2 w-2 mt-2 rounded-full bg-highlight flex-shrink-0" />
                  <span className="text-xs sm:text-sm lg:text-base">{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm sm:text-base md:text-lg">Recommended Skills</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Skills to consider developing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {insights.recommendedSkills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-xs border-primary/40 bg-primary/10 text-brand-soft px-2.5 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;