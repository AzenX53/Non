import Array "mo:base/Array";
import Text "mo:base/Text";

persistent actor MealTracker {

  var meals : [(Text, [Text])] = [];

  public func addMeal(date : Text, meal : Text) : async () {
    var found = false;
    var updated : [(Text, [Text])] = [];

    for ((d, list) in meals.vals()) {
      if (d == date) {
        found := true;
        updated := Array.append(updated, [(date, Array.append(list, [meal]))]);
      } else {
        updated := Array.append(updated, [(d, list)]);
      };
    };

    if (not found) {
      updated := Array.append(updated, [(date, [meal])]);
    };

    meals := updated;
  };

  public query func getMealsForDay(date : Text) : async [Text] {
    for ((d, list) in meals.vals()) {
      if (d == date) return list;
    };
    return [];
  };
}
