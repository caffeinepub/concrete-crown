import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Nat "mo:core/Nat";

module {
  type GangAffiliation = {
    #syndicate;
    #chromeSaints;
    #marrowCrew;
    #losHijosDelfuego;
    #graveUnion;
    #ghostCircuit;
    #ninthCircle;
  };

  type PlayerProfile = {
    id : Principal.Principal;
    name : Text;
    gangAffiliation : GangAffiliation;
    reputationScore : Nat;
    loyaltyScore : Nat;
    chosenEnding : ?Text;
    createdAt : Int;
  };

  type DistrictOwnership = {
    districtName : Text;
    controllingGang : GangAffiliation;
    controlPercent : Nat;
    incomePerTurn : Nat;
  };

  type OldActor = {
    playerProfiles : Map.Map<Principal.Principal, PlayerProfile>;
    districtOwnerships : Map.Map<Text, DistrictOwnership>;
  };

  type NewActor = {
    playerProfiles : Map.Map<Principal.Principal, PlayerProfile>;
    districtOwnerships : Map.Map<Text, DistrictOwnership>;
  };

  public func run(old : OldActor) : NewActor {
    {
      playerProfiles = old.playerProfiles;
      districtOwnerships = old.districtOwnerships;
    };
  };
};
