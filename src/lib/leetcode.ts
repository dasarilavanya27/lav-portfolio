export interface LeetCodeStats {
	totalSolved: number;
	totalQuestions: number;
	easySolved: number;
	totalEasy: number;
	mediumSolved: number;
	totalMedium: number;
	hardSolved: number;
	totalHard: number;
}

export interface LeetCodeCalendar {
	submissionCalendar: string; // JSON string mapping Unix timestamp to submission count
}

async function fetchGraphQL(query: string, variables: Record<string, string>) {
	const res = await fetch("https://leetcode.com/graphql", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
            // Simulating a browser origin avoids many Cloudflare strict challenges
			"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
			"Referer": "https://leetcode.com/",
		},
		body: JSON.stringify({ query, variables }),
		next: { revalidate: 86400 }, // Cache globally for 24 hours
	});

	if (!res.ok) {
		console.error(`LeetCode GraphQL fetch failed: ${res.status}`);
		return null;
	}

	return await res.json();
}

export async function getLeetCodeStats(username: string): Promise<LeetCodeStats | null> {
	try {
		const query = `
        query getUserProfile($username: String!) {
            allQuestionsCount {
                difficulty
                count
            }
            matchedUser(username: $username) {
                submitStats {
                    acSubmissionNum {
                        difficulty
                        count
                    }
                }
            }
        }`;

		const data = await fetchGraphQL(query, { username });
		if (!data?.data?.matchedUser) return null;

		const allQuestions = data.data.allQuestionsCount;
		const acSubmissions = data.data.matchedUser.submitStats.acSubmissionNum;

		const getCount = (arr: { difficulty: string; count: number }[], diff: string) =>
			arr.find((item: { difficulty: string; count: number }) => item.difficulty === diff)?.count || 0;

		return {
			totalSolved: getCount(acSubmissions, "All"),
			totalQuestions: getCount(allQuestions, "All"),
			easySolved: getCount(acSubmissions, "Easy"),
			totalEasy: getCount(allQuestions, "Easy"),
			mediumSolved: getCount(acSubmissions, "Medium"),
			totalMedium: getCount(allQuestions, "Medium"),
			hardSolved: getCount(acSubmissions, "Hard"),
			totalHard: getCount(allQuestions, "Hard"),
		};
	} catch (error) {
		console.error("Error fetching LeetCode stats:", error);
		return null;
	}
}

export async function getLeetCodeCalendar(username: string): Promise<LeetCodeCalendar | null> {
	try {
		const query = `
        query getUserProfileCalendar($username: String!) {
            matchedUser(username: $username) {
                userCalendar {
                    submissionCalendar
                }
            }
        }`;

		const data = await fetchGraphQL(query, { username });
		if (!data?.data?.matchedUser?.userCalendar) return null;

		return {
			submissionCalendar: data.data.matchedUser.userCalendar.submissionCalendar,
		};
	} catch (error) {
		console.error("Error fetching LeetCode calendar:", error);
		return null;
	}
}

export interface LeetCodeContest {
	attendedContestsCount: number;
	rating: number;
	globalRanking: number;
	totalParticipants: number;
	badge: { name: string } | null;
}

export async function getLeetCodeContest(username: string): Promise<LeetCodeContest | null> {
	try {
		const query = `
        query userContestRankingInfo($username: String!) {
            userContestRanking(username: $username) {
                attendedContestsCount
                rating
                globalRanking
                totalParticipants
                badge {
                    name
                }
            }
            userContestRankingHistory(username: $username) {
                rating
                attended
            }
        }`;

		const data = await fetchGraphQL(query, { username });
		if (!data?.data?.userContestRanking) return null;

		const ranking = data.data.userContestRanking;
		const history = data.data.userContestRankingHistory || [];

		let maxRating = ranking.rating || 0;
		history.forEach((h: { rating: number; attended: boolean }) => {
			if (h.attended && h.rating > maxRating) {
				maxRating = h.rating;
			}
		});

		return {
			attendedContestsCount: ranking.attendedContestsCount || 0,
			rating: Math.round(maxRating),
			globalRanking: ranking.globalRanking || 0,
			totalParticipants: ranking.totalParticipants || 0,
			badge: ranking.badge,
		};
	} catch (error) {
		console.error("Error fetching LeetCode contest stats:", error);
		return null;
	}
}
