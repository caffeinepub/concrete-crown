import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Principal = Principal;
export interface DistrictOwnership {
    controllingGang: GangAffiliation;
    districtName: string;
    controlPercent: bigint;
    incomePerTurn: bigint;
}
export interface PlayerProfile {
    id: Principal;
    reputationScore: bigint;
    name: string;
    createdAt: bigint;
    chosenEnding?: string;
    gangAffiliation: GangAffiliation;
    loyaltyScore: bigint;
}
export enum GangAffiliation {
    ninthCircle = "ninthCircle",
    syndicate = "syndicate",
    ghostCircuit = "ghostCircuit",
    graveUnion = "graveUnion",
    marrowCrew = "marrowCrew",
    chromeSaints = "chromeSaints",
    losHijosDelfuego = "losHijosDelfuego"
}
export interface backendInterface {
    createOrUpdateProfile(name: string, gangAffiliation: GangAffiliation): Promise<void>;
    getAllDistrictOwnerships(): Promise<Array<DistrictOwnership>>;
    getMyProfile(): Promise<PlayerProfile>;
    getTopPlayers(): Promise<Array<PlayerProfile>>;
    initializeDistricts(): Promise<void>;
    setChosenEnding(ending: string): Promise<void>;
    updateScores(reputationScore: bigint, loyaltyScore: bigint): Promise<void>;
}
