import { NO_DIVE } from "../models/RegularMeet";
import type { MeetDive, MeetDiver } from "../models/RegularMeet";

export interface CalculatedDive {
    points: number;
    cumulativeTotal: number;
}

export function calculateJudgeScoreSum(dive: MeetDive): number {
    return dive.judgeScores.reduce((total, score) => total + score, 0);
}

export function calculateDivePoints(dive: MeetDive): number {
    return calculateJudgeScoreSum(dive) * dive.difficulty;
}

export function calculateDiverTotals(diver: Pick<MeetDiver, "schedule">): Array<CalculatedDive | null> {
    let cumulativeTotal = 0;

    return diver.schedule.map((dive) => {
        if (dive === null || dive === NO_DIVE) {
            return null;
        }

        const points = calculateDivePoints(dive);
        cumulativeTotal += points;
        return { points, cumulativeTotal };
    });
}