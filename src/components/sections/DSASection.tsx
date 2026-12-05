import React from "react";
import Image from "next/image";
import { getLeetCodeStats, getLeetCodeCalendar, getLeetCodeContest } from "@/lib/leetcode";
import { SiLeetcode } from "react-icons/si";
import { profile } from "@/data/data";

// Helpers
const processLeetCodeData = (submissionCalendar: string) => {
    let rawData: Record<string, number> = {};
    try {
        rawData = JSON.parse(submissionCalendar);
    } catch {
        return {
            weeks: [],
            totalActiveDays: 0,
            maxStreak: 0,
            totalSubmissions: 0,
        };
    }
    
    // Map timestamps to YYYY-MM-DD
    const dataMap = new Map<string, number>();
    let totalSubmissions = 0;
    
    Object.entries(rawData).forEach(([timestamp, count]) => {
        const date = new Date(parseInt(timestamp) * 1000);
        const dateString = date.toISOString().split("T")[0];
        dataMap.set(dateString, count);
        totalSubmissions += count;
    });

    // Calculate streaks and active days
    const sortedDates = Array.from(dataMap.keys()).sort();
    let maxStreak = 0;
    let currentStreak = 0;
    let prevDate: Date | null = null;

    for (const dateStr of sortedDates) {
        const d = new Date(dateStr);
        if (!prevDate) {
            currentStreak = 1;
        } else {
            const diffTime = Math.abs(d.getTime() - prevDate.getTime());
            const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays === 1) {
                currentStreak++;
            } else if (diffDays > 1) {
                currentStreak = 1;
            }
        }
        if (currentStreak > maxStreak) maxStreak = currentStreak;
        prevDate = d;
    }

    const totalActiveDays = sortedDates.length;

    // Generate last 364 days (52 weeks exactly)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const pastYear = new Date(today);
    pastYear.setFullYear(today.getFullYear() - 1);
    
    // Align to Sunday
    const diff = pastYear.getDay(); 
    const startDate = new Date(pastYear);
    startDate.setDate(pastYear.getDate() - diff);

    type WeekDay =
        | { date: string; count: number; level: number; outOfBounds: boolean }
        | {
              outOfBounds: true;
              date?: undefined;
              count?: undefined;
              level?: undefined;
          };
    const weeks: WeekDay[][] = [];
    let currentWeek: WeekDay[] = [];
    const current = new Date(startDate);
    
    const monthsList = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    while (current <= today) {
        const dateString = current.toISOString().split("T")[0];
        const count = dataMap.get(dateString) || 0;
        
        let level = 0;
        if (count === 1) level = 1;
        else if (count >= 2 && count <= 3) level = 2;
        else if (count >= 4 && count <= 5) level = 3;
        else if (count >= 6) level = 4;

        currentWeek.push({
            date: dateString,
            count,
            level,
            outOfBounds: current < pastYear
        });

        current.setDate(current.getDate() + 1);

        if (currentWeek.length === 7) {
            weeks.push(currentWeek);
            currentWeek = [];
        }
    }
    
    if (currentWeek.length > 0) {
        while(currentWeek.length < 7) {
            currentWeek.push({ outOfBounds: true });
        }
        weeks.push(currentWeek);
    }

    type MonthGroup = { monthStr: string; weeks: WeekDay[][] };
    const monthsGroups: MonthGroup[] = [];
    let currentMonthStr = "";
    let currentMonthGroup: WeekDay[][] = [];

    weeks.forEach(week => {
        const firstValidDay = week.find(d => !d.outOfBounds && d.date) || week[0];
        const monthStr = firstValidDay.date ? monthsList[new Date(firstValidDay.date).getMonth()] : "";
        
        if (monthStr !== currentMonthStr) {
            if (currentMonthGroup.length > 0) {
                monthsGroups.push({ monthStr: currentMonthStr, weeks: currentMonthGroup });
            }
            currentMonthStr = monthStr;
            currentMonthGroup = [week];
        } else {
            currentMonthGroup.push(week);
        }
    });

    if (currentMonthGroup.length > 0) {
        monthsGroups.push({ monthStr: currentMonthStr, weeks: currentMonthGroup });
    }

    return { monthsGroups, totalActiveDays, maxStreak, totalSubmissions };
};

export default async function DSASection() {
	const username = profile.leetcode.split("/").filter(Boolean).at(-1) ?? "";
	const stats = await getLeetCodeStats(username);
	const calendar = await getLeetCodeCalendar(username);
	const contest = await getLeetCodeContest(username);

	if (!stats || !calendar) {
		return null;
	}

	const { monthsGroups, totalActiveDays, maxStreak, totalSubmissions } = processLeetCodeData(calendar.submissionCalendar);
    
    const safeTotal = stats.totalSolved || 1;
    const easyPerc = stats.easySolved / safeTotal;
    const medPerc = stats.mediumSolved / safeTotal;
    const hardPerc = stats.hardSolved / safeTotal;
    
    const radius = 58;
    const circ = 2 * Math.PI * radius; 
    const getStroke = (perc: number) => Math.max(0, (perc * circ) - 6); 

	return (
		<section id="dsa" className="py-24 relative bg-background">
			<div className="container mx-auto px-4 md:px-8 max-w-[1200px]">
				<div className="mb-12 text-center">
					<span className="text-accent font-mono tracking-wider uppercase text-sm mb-2 flex items-center justify-center gap-2">
                        <SiLeetcode className="text-[#FFA116] text-xl" /> Problem Solving
                    </span>
					<h2 className="text-3xl md:text-5xl font-bold font-sans text-foreground">Data Structures & Algorithms</h2>
					<div className="w-16 h-1 bg-accent mx-auto mt-6 rounded-full" />
				</div>

                {contest && (
                    <div className="w-full mb-6 relative group overflow-hidden rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none flex-shrink-0 border border-black/5 dark:border-white/5">
                        {/* Base border & Background */}
                        <div className="absolute inset-0 bg-white dark:bg-slate-900 border border-black/10 dark:border-white/10 rounded-[24px] transition-colors group-hover:border-transparent"></div>
                        {/* Running Border effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-[24px]">
                            <div className="absolute -inset-[30%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%,#00000000_50%,hsl(var(--accent))_100%)]"></div>
                        </div>
                        {/* Inner Masking */}
                        <div className="absolute inset-[1.5px] bg-white dark:bg-slate-900 rounded-[22.5px]"></div>

                        <div className="relative z-10 p-6 md:p-8 lg:px-12 flex flex-wrap md:flex-nowrap gap-6 md:gap-12 items-center justify-between w-full h-full">
                            <div className="flex flex-col">
                                <span className="text-[14px] text-gray-500 dark:text-gray-400 font-medium mb-1">Max Rating</span>
                                <span className="text-3xl font-bold text-gray-900 dark:text-white">{contest.rating.toLocaleString()}</span>
                            </div>

                            <div className="flex items-center gap-4">
                                <Image 
                                    src="/assets/leetcode-knight.gif" 
                                    alt="LeetCode Knight Badge" 
                                    width={56}
                                    height={56}
                                    className="object-contain drop-shadow-sm" 
                                    unoptimized
                                />
                                <div className="flex flex-col">
                                    <span className="text-[14px] text-gray-500 dark:text-gray-400 font-medium mb-1">Level</span>
                                    <span className="text-xl font-bold text-[#00b8a3] dark:text-[#2dd4bf]">{contest.badge?.name || "Participant"}</span>
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-[14px] text-gray-500 dark:text-gray-400 font-medium mb-1">Global Ranking</span>
                                <span className="text-xl font-bold text-gray-900 dark:text-white">{contest.globalRanking.toLocaleString()}
                                    <span className="text-gray-400 dark:text-gray-500 font-medium text-[15px] ml-0.5">/{contest.totalParticipants.toLocaleString()}</span>
                                </span>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-[14px] text-gray-500 dark:text-gray-400 font-medium mb-1">Attended</span>
                                <span className="text-xl font-bold text-gray-900 dark:text-white">{contest.attendedContestsCount}</span>
                            </div>
                        </div>
                    </div>
                )}
				<div className="flex flex-col lg:flex-row gap-6 w-full items-stretch">
                    
                    {/* OVERVIEW CARD */}
					<div className="group relative rounded-[24px] flex-shrink-0 w-full lg:w-[420px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        {/* Base border & Background */}
                        <div className="absolute inset-0 bg-white dark:bg-slate-900 border border-black/10 dark:border-white/10 rounded-[24px] transition-colors group-hover:border-transparent"></div>
                        {/* Running Border effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-[24px]">
                            <div className="absolute -inset-[100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%,#00000000_50%,hsl(var(--accent))_100%)]"></div>
                        </div>
                        {/* Inner Masking */}
                        <div className="absolute inset-[1.5px] bg-white dark:bg-slate-900 rounded-[22.5px]"></div>

                        {/* Content Container */}
                        <div className="relative z-10 p-6 md:p-8 flex flex-col w-full h-full">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Overview</h3>
                            <a href={`https://leetcode.com/u/${username}/`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-accent hover:text-accent-hover transition-colors flex items-center gap-1">
                                View Profile <span className="rotate-45 block">↗</span>
                            </a>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2">
                            {/* Doughnut Chart */}
                            <div className="relative w-[140px] h-[140px]">
                                <svg width="140" height="140" viewBox="0 0 140 140" className="rotate-[-90deg]">
                                    {/* Background Track */}
                                    <circle r={radius} cx="70" cy="70" fill="none" strokeWidth="6" className="stroke-gray-200 dark:stroke-white/10" />
                                    
                                    {/* Easy Ring */}
                                    <circle 
                                        r={radius} cx="70" cy="70" 
                                        fill="none" strokeWidth="6" stroke="#00b8a3" strokeLinecap="round"
                                        strokeDasharray={`${getStroke(easyPerc)} ${circ}`} 
                                    />
                                    {/* Med Ring */}
                                    <circle 
                                        r={radius} cx="70" cy="70" 
                                        fill="none" strokeWidth="6" stroke="#ffc01e" strokeLinecap="round"
                                        strokeDasharray={`${getStroke(medPerc)} ${circ}`} 
                                        transform={`rotate(${easyPerc * 360} 70 70)`}
                                    />
                                    {/* Hard Ring */}
                                    <circle 
                                        r={radius} cx="70" cy="70" 
                                        fill="none" strokeWidth="6" stroke="#ef4743" strokeLinecap="round"
                                        strokeDasharray={`${getStroke(hardPerc)} ${circ}`} 
                                        transform={`rotate(${(easyPerc + medPerc) * 360} 70 70)`}
                                    />
                                </svg>
                                
                                <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                                    <span className="text-[32px] font-bold text-gray-900 dark:text-white leading-none tracking-tight">{stats.totalSolved}</span>
                                    <span className="text-[13px] text-gray-500 dark:text-gray-400 font-medium mt-1">/{stats.totalQuestions}</span>
                                    <div className="flex items-center gap-1.5 mt-2">
                                        <div className="w-2 h-2 rounded-full bg-accent" />
                                        <span className="text-[11px] text-gray-600 dark:text-gray-300 font-medium">Solved</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* List block */}
                            <div className="flex flex-col gap-3 flex-1 ml-6">
                                <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 flex flex-col border border-gray-100 dark:border-white/5">
                                    <div className="flex justify-between items-center w-full">
                                        <span className="text-[13px] text-[#00b8a3] font-semibold">Easy</span>
                                        <span className="text-gray-900 dark:text-white font-semibold text-[15px]">{stats.easySolved}<span className="text-gray-400 dark:text-gray-500 font-medium text-[12px] ml-0.5">/{stats.totalEasy}</span></span>
                                    </div>
                                </div>
                                <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 flex flex-col border border-gray-100 dark:border-white/5">
                                    <div className="flex justify-between items-center w-full">
                                        <span className="text-[13px] text-[#ffc01e] font-semibold">Medium</span>
                                        <span className="text-gray-900 dark:text-white font-semibold text-[15px]">{stats.mediumSolved}<span className="text-gray-400 dark:text-gray-500 font-medium text-[12px] ml-0.5">/{stats.totalMedium}</span></span>
                                    </div>
                                </div>
                                <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-3 flex flex-col border border-gray-100 dark:border-white/5">
                                    <div className="flex justify-between items-center w-full">
                                        <span className="text-[13px] text-[#ef4743] font-semibold">Hard</span>
                                        <span className="text-gray-900 dark:text-white font-semibold text-[15px]">{stats.hardSolved}<span className="text-gray-400 dark:text-gray-500 font-medium text-[12px] ml-0.5">/{stats.totalHard}</span></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </div>
					</div>

                    {/* HEATMAP CARD */}
					<div className="group relative rounded-[24px] flex-1 w-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none overflow-hidden">
                        {/* Base border & Background */}
                        <div className="absolute inset-0 bg-white dark:bg-slate-900 border border-black/10 dark:border-white/10 rounded-[24px] transition-colors group-hover:border-transparent"></div>
                        {/* Running Border effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden rounded-[24px]">
                            <div className="absolute -inset-[100%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%,#00000000_50%,hsl(var(--accent))_100%)]"></div>
                        </div>
                        {/* Inner Masking */}
                        <div className="absolute inset-[1.5px] bg-white dark:bg-slate-900 rounded-[22.5px]"></div>

                        {/* Content Container */}
                        <div className="relative z-10 p-6 md:p-8 flex flex-col w-full h-full overflow-hidden">
                        {/* Header Stats */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full mb-8 gap-4">
                            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200">
                                <span className="font-bold text-gray-900 dark:text-white text-xl mr-1">{totalSubmissions}</span> submissions in the past year
                            </h3>
                            <div className="flex items-center gap-6 text-[13px]">
                                <p className="text-gray-500 dark:text-gray-400">Total active days: <span className="font-bold text-gray-800 dark:text-gray-200">{totalActiveDays}</span></p>
                                <p className="text-gray-500 dark:text-gray-400">Max streak: <span className="font-bold text-gray-800 dark:text-gray-200">{maxStreak}</span></p>
                            </div>
                        </div>

                        {/* Calendar Grid Container */}
                        <div className="w-full overflow-x-auto pb-6 scrollbar-hide flex-1">
                            {/* LeetCode standard inner min-width */}
                            <div className="min-w-[700px] flex flex-col h-full justify-between">
                                {/* Grid */}
                                <div className="flex gap-3">
                                    {monthsGroups?.map((month, mIdx) => (
                                        <div key={mIdx} className="flex flex-col gap-2 relative">
                                            <div className="flex gap-[4px]">
                                                {month.weeks.map((week, wIdx) => (
                                                    <div key={wIdx} className="flex flex-col gap-[4px]">
                                                        {week.map((day, dIdx) => {
                                                            if (day.outOfBounds) return <div key={dIdx} className="w-[12px] h-[12px] rounded-[3px] opacity-0" />;

                                                            let bg = "bg-gray-100 dark:bg-white/5";
                                                            if (day.level === 1) bg = "bg-[#39d353]/50";
                                                            else if (day.level === 2) bg = "bg-[#39d353]/70";
                                                            else if (day.level === 3) bg = "bg-[#39d353]/90";
                                                            else if (day.level === 4) bg = "bg-[#39d353]";

                                                            return (
                                                                <div 
                                                                    key={dIdx} 
                                                                    className={`w-[12px] h-[12px] rounded-[3px] transition-colors ${bg} hover:border hover:border-black/30 dark:hover:border-white/50 cursor-pointer relative group/day flex-shrink-0`}
                                                                >
                                                                    {/* Show tooltip below for top 2 rows (dIdx 0-1), above for the rest */}
                                                                    <div className={`absolute ${dIdx <= 1 ? 'top-[120%]' : 'bottom-[120%]'} left-1/2 -translate-x-1/2 bg-black/80 dark:bg-white text-white dark:text-black text-[11px] px-2.5 py-1.5 rounded-md opacity-0 group-hover/day:opacity-100 whitespace-nowrap pointer-events-none z-50 font-medium transition-opacity shadow-xl`}>
                                                                        {day.count} submissions on {day.date}
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                ))}
                                            </div>
                                            <span className="text-[11px] text-gray-400 font-medium w-full text-center mt-0.5">
                                                {month.monthStr}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400 mt-2 w-full justify-end font-medium pt-2 border-t border-black/5 dark:border-white/5 tracking-wide">
                            <span className="mr-1">Less</span>
                            <div className="w-[12px] h-[12px] rounded-[3px] bg-gray-100 dark:bg-white/5" />
                            <div className="w-[12px] h-[12px] rounded-[3px] bg-[#39d353]/50" />
                            <div className="w-[12px] h-[12px] rounded-[3px] bg-[#39d353]/70" />
                            <div className="w-[12px] h-[12px] rounded-[3px] bg-[#39d353]/90" />
                            <div className="w-[12px] h-[12px] rounded-[3px] bg-[#39d353]" />
                            <span className="ml-1">More</span>
                        </div>
                        </div>
                    </div>
				</div>
			</div>
		</section>
	);
}
