import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Migration "migration";

(with migration = Migration.run)
actor {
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

  func compareProfiles(profile1 : PlayerProfile, profile2 : PlayerProfile) : Order.Order {
    Nat.compare(profile2.reputationScore, profile1.reputationScore);
  };

  var playerProfiles = Map.empty<Principal.Principal, PlayerProfile>();
  var districtOwnerships = Map.empty<Text, DistrictOwnership>();

  public shared ({ caller }) func createOrUpdateProfile(name : Text, gangAffiliation : GangAffiliation) : async () {
    let newProfile : PlayerProfile = {
      id = caller;
      name;
      gangAffiliation;
      reputationScore = 50;
      loyaltyScore = 50;
      chosenEnding = null;
      createdAt = Time.now();
    };
    playerProfiles.add(caller, newProfile);
  };

  public query ({ caller }) func getMyProfile() : async PlayerProfile {
    switch (playerProfiles.get(caller)) {
      case (null) { Runtime.trap("Profile does not exist") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func getAllDistrictOwnerships() : async [DistrictOwnership] {
    districtOwnerships.values().toArray();
  };

  public query ({ caller }) func getTopPlayers() : async [PlayerProfile] {
    let values = playerProfiles.values().toArray();
    let sorted = values.sort(compareProfiles);
    sorted;
  };

  public shared ({ caller }) func updateScores(reputationScore : Nat, loyaltyScore : Nat) : async () {
    switch (playerProfiles.get(caller)) {
      case (null) { Runtime.trap("Profile does not exist") };
      case (?profile) {
        if (reputationScore > 100 or loyaltyScore > 100) {
          Runtime.trap("Scores must be between 0 and 100");
        };
        let updatedProfile : PlayerProfile = {
          profile with
          reputationScore;
          loyaltyScore;
        };
        playerProfiles.add(caller, updatedProfile);
      };
    };
  };

  public shared ({ caller }) func setChosenEnding(ending : Text) : async () {
    switch (playerProfiles.get(caller)) {
      case (null) { Runtime.trap("Profile does not exist") };
      case (?profile) {
        let updatedProfile : PlayerProfile = {
          profile with
          chosenEnding = ?ending;
        };
        playerProfiles.add(caller, updatedProfile);
      };
    };
  };

  public shared ({ caller }) func initializeDistricts() : async () {
    if (districtOwnerships.size() > 0) {
      Runtime.trap("Districts already initialized");
    };
    let initialDistricts : [DistrictOwnership] = [
      {
        districtName = "Silver Square";
        controllingGang = #syndicate;
        controlPercent = 70;
        incomePerTurn = 1000;
      },
      {
        districtName = "Edgewater Heights";
        controllingGang = #chromeSaints;
        controlPercent = 60;
        incomePerTurn = 800;
      },
      {
        districtName = "Industrial Block";
        controllingGang = #marrowCrew;
        controlPercent = 80;
        incomePerTurn = 1200;
      },
      {
        districtName = "Flame Barrio";
        controllingGang = #losHijosDelfuego;
        controlPercent = 75;
        incomePerTurn = 1100;
      },
      {
        districtName = "Cemetery Row";
        controllingGang = #graveUnion;
        controlPercent = 65;
        incomePerTurn = 900;
      },
      {
        districtName = "Ghost Line";
        controllingGang = #ghostCircuit;
        controlPercent = 85;
        incomePerTurn = 1300;
      },
      {
        districtName = "Ninth Circle";
        controllingGang = #ninthCircle;
        controlPercent = 90;
        incomePerTurn = 1400;
      },
    ];

    for (district in initialDistricts.values()) {
      districtOwnerships.add(district.districtName, district);
    };
  };
};
