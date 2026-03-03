import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type DistrictOwnership,
  GangAffiliation,
  type PlayerProfile,
} from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

export { GangAffiliation };
export type { PlayerProfile, DistrictOwnership };

export function useDistrictOwnerships() {
  const { actor, isFetching } = useActor();
  return useQuery<DistrictOwnership[]>({
    queryKey: ["districtOwnerships"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getAllDistrictOwnerships();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useMyProfile() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<PlayerProfile | null>({
    queryKey: ["myProfile", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return null;
      try {
        return await actor.getMyProfile();
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!identity,
    staleTime: 10_000,
  });
}

export function useTopPlayers() {
  const { actor, isFetching } = useActor();
  return useQuery<PlayerProfile[]>({
    queryKey: ["topPlayers"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getTopPlayers();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useCreateOrUpdateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      gangAffiliation,
    }: {
      name: string;
      gangAffiliation: GangAffiliation;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.createOrUpdateProfile(name, gangAffiliation);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      void queryClient.invalidateQueries({ queryKey: ["topPlayers"] });
    },
  });
}

export function useSetChosenEnding() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (ending: string) => {
      if (!actor) throw new Error("Not connected");
      await actor.setChosenEnding(ending);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });
}

export function useInitializeDistricts() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      try {
        await actor.initializeDistricts();
      } catch {
        // Idempotent — ignore if already initialized
      }
    },
  });
}
