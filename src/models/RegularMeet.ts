export const MAX_MEET_ROUNDS = 6;
export const NO_DIVE = "no-dive" as const;

export type JudgeScores = [number, number, number];

export interface MeetDive {
    id: string;
    catalogKey: string | null;
    difficulty: number;
    judgeScores: JudgeScores;
}

export interface MeetDiver {
    id: string;
    name: string;
    isHome: boolean;
    schedule: MeetScheduleEntry[];
}

export type MeetScheduleEntry = MeetDive | typeof NO_DIVE | null;

export interface MeetDivePosition {
    diverId: string;
    roundIndex: number;
}

export interface RegularMeet {
    id: string;
    divers: MeetDiver[];
    started?: boolean;
    currentPosition?: MeetDivePosition | null;
}